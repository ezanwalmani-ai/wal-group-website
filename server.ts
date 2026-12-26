import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import zlib from 'zlib';
import { createServer as createViteServer } from 'vite';
import { handleImageOptimization } from './src/server/imageService';
import { fetchGa4AnalyticsReport } from './src/server/ga4Service';
import { saveBookingToSupabase, saveLeadToSupabase, saveContactSubmissionToSupabase, saveJobApplicationToSupabase, saveTicketToSupabase, saveWebsiteProjectRequestToSupabase, supabase } from './src/lib/supabase';

const app = express();
const PORT = 3000;

const ADMIN_EMAIL_ALLOWLIST = new Set([
  'thewalgroupinfo@gmail.com',
  'thewalgroups@gmail.com',
]);

function timingSafeTokenMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

async function requireAdminAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required to access admin endpoints.',
    });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication token is missing.',
    });
  }

  // Optional server-to-server / CI admin token from environment
  const envAdminToken = process.env.ADMIN_API_TOKEN;
  if (envAdminToken && envAdminToken.trim().length > 0 && timingSafeTokenMatch(token, envAdminToken.trim())) {
    return next();
  }

  // Verify Supabase JWT server-side
  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.',
      });
    }

    const email = (data.user.email || '').toLowerCase();
    const isAdminUser =
      data.user.app_metadata?.role === 'admin' ||
      data.user.app_metadata?.is_admin === true ||
      ADMIN_EMAIL_ALLOWLIST.has(email) ||
      email.endsWith('@walgroup.com');

    if (!isAdminUser) {
      return res.status(403).json({
        success: false,
        message: 'Administrator privileges are required.',
      });
    }

    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Unable to verify authentication token.',
    });
  }
}

const COMPRESSIBLE_CONTENT_TYPE =
  /^(?:text\/|application\/(?:javascript|x-javascript|json|xml|manifest\+json|ld\+json)|image\/svg\+xml)/i;

// Zero-dependency gzip compression for text/JS/CSS/JSON/SVG responses >= 1KB
app.use((req, res, next) => {
  const acceptEncoding = req.headers['accept-encoding'];
  if (
    req.method === 'HEAD' ||
    req.headers.range ||
    typeof acceptEncoding !== 'string' ||
    !acceptEncoding.includes('gzip')
  ) {
    return next();
  }

  const origWrite = res.write.bind(res);
  const origEnd = res.end.bind(res);
  let gzip: zlib.Gzip | null = null;
  let decided = false;

  const vary = res.getHeader('Vary');
  if (!vary) {
    res.setHeader('Vary', 'Accept-Encoding');
  } else if (!String(vary).toLowerCase().includes('accept-encoding')) {
    res.setHeader('Vary', `${vary}, Accept-Encoding`);
  }

  const toBuffer = (chunk: unknown, encoding?: BufferEncoding): Buffer => {
    if (Buffer.isBuffer(chunk)) return chunk;
    if (chunk instanceof Uint8Array) return Buffer.from(chunk);
    return Buffer.from(String(chunk), encoding);
  };

  const canCompress = (initialSize?: number): boolean => {
    if (res.headersSent) return false;
    if (res.statusCode < 200 || res.statusCode === 204 || res.statusCode === 304) return false;
    if (res.getHeader('Content-Encoding')) return false;

    const contentType = String(res.getHeader('Content-Type') || '');
    if (!COMPRESSIBLE_CONTENT_TYPE.test(contentType)) return false;

    const contentLengthHeader = res.getHeader('Content-Length');
    const knownLength =
      contentLengthHeader !== undefined ? Number(contentLengthHeader) : initialSize;
    if (knownLength !== undefined && !Number.isNaN(knownLength) && knownLength < 1024) {
      return false;
    }

    return true;
  };

  const initGzip = () => {
    res.removeHeader('Content-Length');
    res.removeHeader('Accept-Ranges');
    res.setHeader('Content-Encoding', 'gzip');

    gzip = zlib.createGzip({ level: zlib.constants.Z_DEFAULT_COMPRESSION });
    gzip.on('data', (compressedChunk: Buffer) => {
      origWrite(compressedChunk);
    });
    gzip.on('end', () => {
      origEnd();
    });
    gzip.on('error', () => {
      if (!res.writableEnded) origEnd();
    });

    res.on('close', () => {
      if (gzip && !gzip.destroyed) gzip.destroy();
    });
  };

  res.write = function (chunk: any, encoding?: any, cb?: any): boolean {
    if (!decided) {
      decided = true;
      if (canCompress()) {
        initGzip();
      }
    }
    if (gzip) {
      const enc = typeof encoding === 'string' ? (encoding as BufferEncoding) : undefined;
      const callback = typeof encoding === 'function' ? encoding : cb;
      return gzip.write(toBuffer(chunk, enc), callback);
    }
    return origWrite(chunk, encoding, cb);
  } as typeof res.write;

  res.end = function (chunk?: any, encoding?: any, cb?: any): typeof res {
    const enc = typeof encoding === 'string' ? (encoding as BufferEncoding) : undefined;
    const callback = typeof encoding === 'function' ? encoding : cb;

    if (!decided) {
      decided = true;
      const initialBuf =
        chunk !== undefined && chunk !== null && typeof chunk !== 'function'
          ? toBuffer(chunk, enc)
          : undefined;
      if (canCompress(initialBuf ? initialBuf.length : 0)) {
        initGzip();
        if (callback) res.once('finish', callback);
        gzip!.end(initialBuf);
        return res;
      }
      return origEnd(chunk, encoding, cb);
    }

    if (gzip) {
      if (callback) res.once('finish', callback);
      if (chunk !== undefined && chunk !== null && typeof chunk !== 'function') {
        gzip.end(toBuffer(chunk, enc));
      } else {
        gzip.end();
      }
      return res;
    }

    return origEnd(chunk, encoding, cb);
  } as typeof res.end;

  next();
});

app.use(express.json());

// Helper function to send email notifications securely via Resend API (or fallback logging)
async function sendEmailNotification(to: string, subject: string, htmlContent: string) {
  console.log(`[EMAIL DISPATCH INITIATED] To: ${to} | Subject: ${subject}`);
  
  const resendApiKey = process.env.RESEND_API_KEY;
  const resendFrom = process.env.RESEND_FROM_EMAIL || 'Wal Group <onboarding@resend.dev>';
  
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [to],
          subject,
          html: htmlContent
        })
      });
      const data = await response.json();
      if (!response.ok) {
        console.warn(`[RESEND EMAIL WARNING] Response ${response.status}:`, data);
        // If domain not verified on custom sender, attempt fallback with onboarding@resend.dev
        if (resendFrom !== 'Wal Group <onboarding@resend.dev>') {
          console.log('[RESEND EMAIL RETRY] Retrying with onboarding@resend.dev...');
          const retryRes = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${resendApiKey}`
            },
            body: JSON.stringify({
              from: 'Wal Group <onboarding@resend.dev>',
              to: [to],
              subject,
              html: htmlContent
            })
          });
          const retryData = await retryRes.json();
          console.log(`[RESEND RETRY RESULT] Status ${retryRes.status}:`, retryData);
          return { success: retryRes.ok, data: retryData };
        }
      } else {
        console.log(`[RESEND EMAIL SUCCESS] Sent to ${to}:`, data);
      }
      return { success: response.ok, data };
    } catch (err) {
      console.error('[RESEND EMAIL ERROR]', err);
      return { success: false, error: err };
    }
  } else {
    console.log(`[EMAIL SIMULATION] Delivery queued for ${to}. Set RESEND_API_KEY in environment for live delivery.`);
    return { success: true, simulated: true };
  }
}

// File persistence paths
const DATA_DIR = path.join(process.cwd(), 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
const CAREERS_FILE = path.join(DATA_DIR, 'careers.json');
const TICKETS_FILE = path.join(DATA_DIR, 'tickets.json');
const WEBSITE_PROJECTS_FILE = path.join(DATA_DIR, 'website_projects.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface BookingRecord {
  id: string;
  companyName: string;
  industry: string;
  country: string;
  website?: string;
  companySize: string;
  fullName: string;
  email: string;
  phone: string;
  jobTitle: string;
  linkedin?: string;
  selectedServices: string[];
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  meetingType: string;
  projectDescription: string;
  currentChallenges?: string;
  expectedTeamSize?: string;
  budget?: string;
  timeline?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Canceled' | 'Rescheduled';
  createdAt: string;
  meetLink: string;
  googleCalendarUrl?: string;
  notes?: string;
  routedTo: string;
}

interface LeadRecord {
  id: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  country?: string;
  industry?: string;
  fleetSize?: string;
  teamSize?: string;
  challenges?: string;
  servicesOfInterest?: string[];
  score: 'Hot' | 'Warm' | 'Cold';
  scoreReason?: string;
  sessionId?: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Closed';
  createdAt: string;
  routedTo: string;
  notes?: string;
}

// Data helper functions
function loadData<T>(file: string, defaultVal: T): T {
  try {
    if (fs.existsSync(file)) {
      const data = fs.readFileSync(file, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error(`Error reading file ${file}:`, err);
  }
  return defaultVal;
}

function saveData<T>(file: string, data: T): void {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing file ${file}:`, err);
  }
}

// Generate ICS calendar string helper
function generateICS(booking: BookingRecord): string {
  const cleanId = booking.id.replace(/[^a-zA-Z0-9]/g, '');
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  
  let startDateStr = now;
  try {
    const d = new Date(`${booking.preferredDate}T${booking.preferredTime || '10:00'}:00`);
    if (!isNaN(d.getTime())) {
      startDateStr = d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    }
  } catch {
    // fallback
  }

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wal Group//Discovery Call Scheduler//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${cleanId}@walgroups.com`,
    `DTSTAMP:${now}`,
    `DTSTART:${startDateStr}`,
    `SUMMARY:Wal Group Discovery Call - ${booking.companyName}`,
    `DESCRIPTION:Wal Group Discovery Call\\nBooking ID: ${booking.id}\\nClient: ${booking.fullName} (${booking.email})\\nCompany: ${booking.companyName}\\nMeeting Link: ${booking.meetLink}\\nServices: ${booking.selectedServices.join(', ')}`,
    `LOCATION:${booking.meetLink}`,
    `ORGANIZER;CN="Wal Group Discovery Team":mailto:thewalgroupinfo@gmail.com`,
    `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN=${booking.fullName}:mailto:${booking.email}`,
    `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;CN="Wal Group Info":mailto:thewalgroupinfo@gmail.com`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

function generateGoogleCalendarUrl(booking: BookingRecord): string {
  try {
    const title = encodeURIComponent(`Wal Group Discovery Call - ${booking.companyName}`);
    let cleanDate = booking.preferredDate ? booking.preferredDate.replace(/-/g, '') : new Date().toISOString().split('T')[0].replace(/-/g, '');
    const startIso = `${cleanDate}T140000Z`;
    const endIso = `${cleanDate}T143000Z`;
    const dates = `${startIso}/${endIso}`;
    const details = encodeURIComponent(
      `Wal Group Discovery Call\n\n` +
      `Booking ID: ${booking.id}\n` +
      `Client Name: ${booking.fullName}\n` +
      `Email: ${booking.email}\n` +
      `Phone: ${booking.phone}\n` +
      `Company: ${booking.companyName}\n` +
      `Services: ${booking.selectedServices.join(', ')}\n` +
      `Meeting Link: ${booking.meetLink}\n\n` +
      `Notes: ${booking.projectDescription || 'N/A'}`
    );
    const location = encodeURIComponent(booking.meetLink);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}&add=${encodeURIComponent(booking.email)}`;
  } catch {
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Wal Group Discovery Call')}`;
  }
}

// Rate limiting
const rateLimitStore = new Map<string, { count: number; firstRequest: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const max = 25;

  const record = rateLimitStore.get(ip);
  if (!record) {
    rateLimitStore.set(ip, { count: 1, firstRequest: now });
    return false;
  }

  if (now - record.firstRequest > windowMs) {
    rateLimitStore.set(ip, { count: 1, firstRequest: now });
    return false;
  }

  record.count += 1;
  return record.count > max;
}

// ----------------- API ROUTES ----------------- //

// 1. Discovery Call Booking Route
app.post('/api/bookings', (req, res) => {
  try {
    const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
    if (isRateLimited(clientIp)) {
      return res.status(429).json({ success: false, message: 'Too many requests. Please try again later.' });
    }

    const {
      companyName,
      industry,
      country,
      website,
      companySize,
      fullName,
      email,
      phone,
      jobTitle,
      linkedin,
      selectedServices,
      preferredDate,
      preferredTime,
      timezone,
      meetingType,
      projectDescription,
      currentChallenges,
      expectedTeamSize,
      budget,
      timeline,
      recaptchaToken
    } = req.body;

    if (!companyName || !fullName || !email || !preferredDate || !preferredTime) {
      return res.status(400).json({ success: false, message: 'Missing required fields for booking.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address provided.' });
    }

    if (recaptchaToken === 'BOT_TRIGGER') {
      return res.status(400).json({ success: false, message: 'Spam validation failed.' });
    }

    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const bookingId = `WAL-DEMO-${randomCode}`;
    
    const meetCode = Math.random().toString(36).substring(2, 5) + '-' + Math.random().toString(36).substring(2, 6) + '-' + Math.random().toString(36).substring(2, 5);
    const meetLink = `https://meet.google.com/${meetCode}`;

    const newBooking: BookingRecord = {
      id: bookingId,
      companyName,
      industry: industry || 'Logistics & Fleet Operations',
      country: country || 'United States',
      website,
      companySize: companySize || '11-50 employees',
      fullName,
      email,
      phone: phone ? String(phone).trim() : '',
      jobTitle: jobTitle || 'Operations Executive',
      linkedin,
      selectedServices: Array.isArray(selectedServices) && selectedServices.length > 0 ? selectedServices : ['Amazon DSP Dispatch', 'Back-Office Outsourcing'],
      preferredDate,
      preferredTime,
      timezone: timezone || 'EST (UTC-5)',
      meetingType: meetingType || 'Google Meet',
      projectDescription: projectDescription || 'Discovery call for operations outsourcing and backend workflow optimization.',
      currentChallenges,
      expectedTeamSize,
      budget,
      timeline,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      meetLink,
      googleCalendarUrl: '',
      routedTo: 'thewalgroupinfo@gmail.com'
    };

    const googleCalendarUrl = generateGoogleCalendarUrl(newBooking);
    newBooking.googleCalendarUrl = googleCalendarUrl;

    const bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);
    bookings.unshift(newBooking);
    saveData(BOOKINGS_FILE, bookings);

    // Persist to Supabase
    saveBookingToSupabase({
      id: newBooking.id,
      companyName: newBooking.companyName,
      industry: newBooking.industry,
      country: newBooking.country,
      website: newBooking.website,
      companySize: newBooking.companySize,
      fullName: newBooking.fullName,
      email: newBooking.email,
      phone: newBooking.phone,
      jobTitle: newBooking.jobTitle,
      linkedin: newBooking.linkedin,
      selectedServices: newBooking.selectedServices,
      preferredDate: newBooking.preferredDate,
      preferredTime: newBooking.preferredTime,
      timezone: newBooking.timezone,
      meetingType: newBooking.meetingType,
      projectDescription: newBooking.projectDescription,
      currentChallenges: newBooking.currentChallenges,
      expectedTeamSize: newBooking.expectedTeamSize,
      budget: newBooking.budget,
      timeline: newBooking.timeline,
      status: newBooking.status,
      meetLink: newBooking.meetLink,
      googleCalendarUrl: newBooking.googleCalendarUrl,
      notes: newBooking.notes,
      routedTo: newBooking.routedTo
    }).catch((err) => console.error('[Supabase Server Booking Save Error]', err));

    const icsContent = generateICS(newBooking);

    // Dispatch live email notifications
    const adminHtml = `
      <div style="font-family: sans-serif; padding: 20px; color: #1e293b;">
        <h2 style="color: #0a2647;">New Discovery Call Booked (${bookingId})</h2>
        <p><strong>Company Name:</strong> ${companyName}</p>
        <p><strong>Contact Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Date & Time:</strong> ${preferredDate} at ${preferredTime} (${timezone || 'EST'})</p>
        <p><strong>Meeting Link:</strong> <a href="${meetLink}">${meetLink}</a></p>
        <p><strong>Project Description:</strong> ${projectDescription}</p>
      </div>
    `;

    const clientHtml = `
      <div style="font-family: sans-serif; padding: 20px; color: #1e293b;">
        <h2 style="color: #0a2647;">Discovery Call Confirmation - Wal Group</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for scheduling a discovery call with Wal Group. Your session details are below:</p>
        <ul>
          <li><strong>Reference ID:</strong> ${bookingId}</li>
          <li><strong>Date:</strong> ${preferredDate}</li>
          <li><strong>Time:</strong> ${preferredTime} (${timezone || 'EST'})</li>
          <li><strong>Google Meet Link:</strong> <a href="${meetLink}">${meetLink}</a></li>
        </ul>
        <p>We look forward to speaking with you!</p>
        <p>Best regards,<br><strong>Wal Group Operations Team</strong><br>thewalgroupinfo@gmail.com</p>
      </div>
    `;

    sendEmailNotification('thewalgroupinfo@gmail.com', `[New Booking] ${companyName} - ${fullName}`, adminHtml);
    sendEmailNotification(email, `Discovery Call Confirmed - Wal Group (${bookingId})`, clientHtml);

    return res.json({
      success: true,
      message: 'Discovery Call Successfully Booked!',
      bookingId,
      booking: newBooking,
      meetLink,
      googleCalendarUrl,
      icsContent,
      notificationRecipient: 'thewalgroupinfo@gmail.com',
      internalEmailSent: true,
      clientEmailSent: true
    });
  } catch (err: any) {
    console.error('[BOOKING ERROR]', err);
    return res.status(500).json({
      success: false,
      message: 'We encountered an unexpected error processing your booking. Our administration team has been notified. Please try again or reach us directly at thewalgroupinfo@gmail.com.'
    });
  }
});

// Contact Us Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { fullName, email, phone, companyName, subject, message } = req.body;
    if (!fullName || !email || !message) {
      return res.status(400).json({ success: false, message: 'Full name, email, and message are required.' });
    }

    const submission = {
      id: `CONTACT-${Date.now().toString(36).toUpperCase()}`,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : '',
      companyName: companyName ? String(companyName).trim() : '',
      subject: subject ? String(subject).trim() : 'Contact Us Submission',
      message: String(message).trim(),
      targetEmail: 'thewalgroupinfo@gmail.com',
      createdAt: new Date().toISOString()
    };

    // Always persist locally as a reliable server fallback
    const contacts = loadData<Array<typeof submission>>(CONTACTS_FILE, []);
    contacts.unshift(submission);
    saveData(CONTACTS_FILE, contacts);

    // Attempt Supabase persistence without failing the request if DB is unreachable
    let savedToSupabase = false;
    try {
      const sbResult = await saveContactSubmissionToSupabase({
        fullName: submission.fullName,
        email: submission.email,
        phone: submission.phone,
        companyName: submission.companyName,
        subject: submission.subject,
        message: submission.message,
        targetEmail: submission.targetEmail
      });
      savedToSupabase = Boolean(sbResult && (sbResult as any).success !== false && !(sbResult as any).error);
    } catch (sbErr) {
      console.warn('[Supabase Contact Save Fallback] Stored locally only:', sbErr);
    }

    const adminEmailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">New Contact Us Inquiry</h2>
        <p><strong>From:</strong> ${submission.fullName} (${submission.email})</p>
        <p><strong>Company:</strong> ${submission.companyName || 'N/A'}</p>
        <p><strong>Phone:</strong> ${submission.phone || 'N/A'}</p>
        <p><strong>Subject:</strong> ${submission.subject || 'General Inquiry'}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="background: #f1f5f9; padding: 12px; border-left: 4px solid #0a2647;">${submission.message}</blockquote>
      </div>
    `;

    const clientEmailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">Thank You for Contacting Wal Group</h2>
        <p>Dear ${submission.fullName},</p>
        <p>We have received your message regarding "<strong>${submission.subject || 'General Inquiry'}</strong>". Our operations team will review your inquiry and respond within 24 business hours.</p>
        <br>
        <p>Warm regards,<br><strong>Wal Group Operations</strong><br>thewalgroupinfo@gmail.com</p>
      </div>
    `;

    sendEmailNotification('thewalgroupinfo@gmail.com', `[Contact Us] ${submission.subject || 'New Inquiry'} from ${submission.fullName}`, adminEmailHtml);
    sendEmailNotification(submission.email, `We Received Your Inquiry - Wal Group`, clientEmailHtml);

    return res.json({
      success: true,
      id: submission.id,
      storedLocally: !savedToSupabase,
      message: 'Message successfully received and email notifications dispatched.'
    });
  } catch (err: any) {
    console.error('[CONTACT API ERROR]', err);
    return res.status(500).json({ success: false, message: 'Failed to record contact submission.' });
  }
});

// GET Contact Submissions (Admin fallback records)
app.get('/api/contacts', requireAdminAuth, (_req, res) => {
  const contacts = loadData<any[]>(CONTACTS_FILE, []);
  return res.json({ success: true, total: contacts.length, contacts });
});

// PATCH Contact Submission (Admin fallback sync)
app.patch('/api/contacts/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  const contacts = loadData<any[]>(CONTACTS_FILE, []);
  const index = contacts.findIndex(c => String(c.id) === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Contact record not found.' });
  }
  if (status) contacts[index].status = status;
  if (notes !== undefined) contacts[index].notes = notes;
  saveData(CONTACTS_FILE, contacts);
  return res.json({ success: true, contact: contacts[index] });
});

// DELETE Contact Submission (Admin fallback sync)
app.delete('/api/contacts/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  let contacts = loadData<any[]>(CONTACTS_FILE, []);
  const initialLength = contacts.length;
  contacts = contacts.filter(c => String(c.id) !== id);
  if (contacts.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Contact record not found.' });
  }
  saveData(CONTACTS_FILE, contacts);
  return res.json({ success: true, message: 'Contact deleted.' });
});

// Careers / Job Applications Endpoint
app.post('/api/careers', async (req, res) => {
  try {
    const payload = req.body;
    const { id, fullName, email, phone, position, resumeUrl, resumeFileName, experienceYears } = payload;

    if (!fullName || !email || !position) {
      return res.status(400).json({ success: false, message: 'Missing required candidate application fields.' });
    }

    const applicationId = id || `JOB-${Date.now().toString(36).toUpperCase()}`;
    const applicationRecord = {
      ...payload,
      id: applicationId,
      createdAt: new Date().toISOString()
    };

    // Always persist locally as a reliable server fallback
    const careers = loadData<Array<typeof applicationRecord>>(CAREERS_FILE, []);
    careers.unshift(applicationRecord);
    saveData(CAREERS_FILE, careers);

    // Attempt Supabase persistence without failing the request if DB is unreachable
    let savedToSupabase = false;
    try {
      const sbResult = await saveJobApplicationToSupabase(applicationRecord);
      savedToSupabase = Boolean(sbResult && (sbResult as any).success !== false && !(sbResult as any).error);
    } catch (sbErr) {
      console.warn('[Supabase Careers Save Fallback] Stored locally only:', sbErr);
    }

    const adminEmailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">New Job Application Received (${applicationId})</h2>
        <p><strong>Position:</strong> ${position}</p>
        <p><strong>Candidate:</strong> ${fullName} (${email})</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Experience:</strong> ${experienceYears || 0} Years</p>
        <p><strong>Resume Attachment:</strong> <a href="${resumeUrl}">${resumeFileName || 'Download Resume'}</a></p>
      </div>
    `;

    const clientEmailHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">Job Application Received - Wal Group</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for applying for the position of <strong>${position}</strong> at Wal Group.</p>
        <p>Our HR recruitment team is reviewing your profile and resume. If your qualifications match our open roles, we will contact you directly for a screening interview.</p>
        <br>
        <p>Best of luck,<br><strong>Wal Group HR & Recruitment</strong><br>thewalgroupinfo@gmail.com</p>
      </div>
    `;

    sendEmailNotification('thewalgroupinfo@gmail.com', `[Job App] ${position} - ${fullName}`, adminEmailHtml);
    sendEmailNotification(email, `Application Confirmation - Wal Group (${position})`, clientEmailHtml);

    return res.json({
      success: true,
      id: applicationId,
      storedLocally: !savedToSupabase,
      message: 'Job application received.'
    });
  } catch (err: any) {
    console.error('[CAREERS API ERROR]', err);
    return res.status(500).json({ success: false, message: 'Failed to process job application.' });
  }
});

// GET Job Applications (Admin fallback records)
app.get('/api/careers', requireAdminAuth, (_req, res) => {
  const applications = loadData<any[]>(CAREERS_FILE, []);
  return res.json({ success: true, total: applications.length, applications });
});

// PATCH Job Application (Admin fallback sync)
app.patch('/api/careers/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  const applications = loadData<any[]>(CAREERS_FILE, []);
  const index = applications.findIndex(a => String(a.id) === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Job application not found.' });
  }
  if (status) applications[index].status = status;
  if (notes !== undefined) applications[index].notes = notes;
  saveData(CAREERS_FILE, applications);
  return res.json({ success: true, application: applications[index] });
});

// DELETE Job Application (Admin fallback sync)
app.delete('/api/careers/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  let applications = loadData<any[]>(CAREERS_FILE, []);
  const initialLength = applications.length;
  applications = applications.filter(a => String(a.id) !== id);
  if (applications.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Job application not found.' });
  }
  saveData(CAREERS_FILE, applications);
  return res.json({ success: true, message: 'Job application deleted.' });
});

// Support Ticket Submission Endpoint
app.post('/api/tickets', async (req, res) => {
  try {
    const payload = req.body;
    const { id, fullName, email, phone, companyName, department, subject, priority, message } = payload;

    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Full name, email, subject, and message are required.' });
    }

    const ticketId = id || `WM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullPayload = {
      ...payload,
      id: ticketId,
      department: department || 'Technical Support',
      priority: priority || 'Medium',
      createdAt: new Date().toISOString()
    };

    // Always persist locally as a reliable server fallback
    const tickets = loadData<Array<typeof fullPayload>>(TICKETS_FILE, []);
    tickets.unshift(fullPayload);
    saveData(TICKETS_FILE, tickets);

    // Attempt Supabase persistence without failing the request if DB is unreachable
    let savedToSupabase = false;
    try {
      const sbResult = await saveTicketToSupabase(fullPayload);
      savedToSupabase = Boolean(sbResult && (sbResult as any).success !== false && !(sbResult as any).error);
    } catch (sbErr) {
      console.warn('[Supabase Ticket Save Fallback] Stored locally only:', sbErr);
    }

    const adminHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">New Client Support Ticket (${ticketId})</h2>
        <p><strong>From:</strong> ${fullName} (${email})</p>
        <p><strong>Company:</strong> ${companyName || 'N/A'} | <strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Department:</strong> ${department || 'Technical Support'} | <strong>Priority:</strong> ${priority || 'Medium'}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Description:</strong></p>
        <blockquote style="background: #f1f5f9; padding: 12px; border-left: 4px solid #0a2647;">${message}</blockquote>
      </div>
    `;

    const clientHtml = `
      <div style="font-family: sans-serif; padding: 20px;">
        <h2 style="color: #0a2647;">Support Ticket Received - Wal Group</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for contacting Wal Group Support. Your ticket reference is <strong>${ticketId}</strong>.</p>
        <p>Our operational specialists are reviewing your request in the <strong>${department || 'Technical Support'}</strong> queue and will reply promptly.</p>
        <br>
        <p>Best regards,<br><strong>Wal Group Operations Support</strong><br>thewalgroupinfo@gmail.com</p>
      </div>
    `;

    sendEmailNotification('thewalgroupinfo@gmail.com', `[Ticket ${ticketId}] ${subject} (${priority || 'Medium'})`, adminHtml);
    sendEmailNotification(email, `Support Ticket Logged - Wal Group (${ticketId})`, clientHtml);

    return res.json({
      success: true,
      ticketId,
      storedLocally: !savedToSupabase,
      message: 'Support ticket successfully logged and email notifications dispatched.'
    });
  } catch (err: any) {
    console.error('[TICKETS API ERROR]', err);
    return res.status(500).json({ success: false, message: 'Failed to process support ticket.' });
  }
});

// GET Support Tickets (Admin fallback records)
app.get('/api/tickets', requireAdminAuth, (_req, res) => {
  const tickets = loadData<any[]>(TICKETS_FILE, []);
  return res.json({ success: true, total: tickets.length, tickets });
});

// PATCH Support Ticket (Admin fallback sync)
app.patch('/api/tickets/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, messages } = req.body;
  const tickets = loadData<any[]>(TICKETS_FILE, []);
  const index = tickets.findIndex(t => String(t.id) === id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }
  if (status) tickets[index].status = status;
  if (Array.isArray(messages)) tickets[index].messages = messages;
  saveData(TICKETS_FILE, tickets);
  return res.json({ success: true, ticket: tickets[index] });
});

// DELETE Support Ticket (Admin fallback sync)
app.delete('/api/tickets/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  let tickets = loadData<any[]>(TICKETS_FILE, []);
  const initialLength = tickets.length;
  tickets = tickets.filter(t => String(t.id) !== id);
  if (tickets.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Ticket not found.' });
  }
  saveData(TICKETS_FILE, tickets);
  return res.json({ success: true, message: 'Ticket deleted.' });
});

// Supabase Database Webhook & Edge Functions Listener Endpoint
app.post('/api/supabase-webhook', async (req, res) => {
  try {
    // Validate secret header if configured
    const webhookSecret = process.env.SUPABASE_WEBHOOK_SECRET;
    const authHeader = req.headers['x-supabase-webhook-secret'] || req.headers['authorization'];
    if (webhookSecret && authHeader) {
      const token = authHeader.toString().replace(/^Bearer\s+/i, '');
      if (token !== webhookSecret) {
        console.warn('[SUPABASE WEBHOOK AUTH FAILED] Secret mismatch');
        return res.status(401).json({ success: false, message: 'Unauthorized webhook request.' });
      }
    }

    const body = req.body || {};
    // Extract event details from Supabase payload structures
    const table = (body.table || body.table_name || body.type || '').toString().toLowerCase();
    const eventType = (body.type || body.event || body.action || 'INSERT').toString().toUpperCase();
    const record = body.record || body.data || body.new || body;

    console.log(`[SUPABASE WEBHOOK EVENT RECEIVED] Event: ${eventType} | Table: ${table}`);

    if (!record || typeof record !== 'object' || Object.keys(record).length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid or missing record payload.' });
    }

    const dispatchedEmails: string[] = [];

    // Helper to safely fetch fields whether camelCase or snake_case
    const getVal = (...keys: string[]): any => {
      for (const k of keys) {
        if (record[k] !== undefined && record[k] !== null && record[k] !== '') {
          return record[k];
        }
      }
      return '';
    };

    // 1. Table: contact_submissions / contact
    if (table.includes('contact')) {
      const fullName = getVal('full_name', 'fullName', 'name') || 'Valued Visitor';
      const email = getVal('email', 'email_address');
      const phone = getVal('phone', 'phone_number');
      const companyName = getVal('company_name', 'companyName', 'company');
      const subject = getVal('subject', 'topic') || 'General Contact Inquiry';
      const message = getVal('message', 'comments', 'inquiry') || 'No message content provided.';

      const adminHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2 style="color: #0a2647;">[Supabase Trigger] New Contact Inquiry</h2>
          <p><strong>From:</strong> ${fullName} (${email})</p>
          <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f1f5f9; padding: 12px; border-left: 4px solid #0a2647;">${message}</blockquote>
        </div>
      `;

      sendEmailNotification('thewalgroupinfo@gmail.com', `[Supabase Trigger] Contact Inquiry: ${subject} from ${fullName}`, adminHtml);
      dispatchedEmails.push('thewalgroupinfo@gmail.com');

      if (email) {
        const clientHtml = `
          <div style="font-family: sans-serif; padding: 20px;">
            <h2 style="color: #0a2647;">We Received Your Message - Wal Group</h2>
            <p>Dear ${fullName},</p>
            <p>Thank you for reaching out regarding "<strong>${subject}</strong>". Your inquiry has been received via our Supabase data system. An operations manager will follow up with you within 24 business hours.</p>
            <br>
            <p>Best regards,<br><strong>Wal Group Operations Team</strong><br>thewalgroupinfo@gmail.com</p>
          </div>
        `;
        sendEmailNotification(email, `Inquiry Received - Wal Group`, clientHtml);
        dispatchedEmails.push(email);
      }
    }

    // 2. Table: bookings / discovery_calls
    else if (table.includes('booking') || table.includes('discovery')) {
      const id = getVal('id', 'booking_id', 'bookingId') || `WAL-BOOK-${Date.now()}`;
      const fullName = getVal('full_name', 'fullName', 'name') || 'Valued Client';
      const companyName = getVal('company_name', 'companyName', 'company') || 'Client Organization';
      const email = getVal('email');
      const phone = getVal('phone');
      const preferredDate = getVal('preferred_date', 'preferredDate', 'date') || 'To Be Confirmed';
      const preferredTime = getVal('preferred_time', 'preferredTime', 'time') || 'To Be Confirmed';
      const timezone = getVal('timezone') || 'EST';
      const meetLink = getVal('meet_link', 'meetLink') || 'https://meet.google.com/wal-group-discovery';
      const projectDescription = getVal('project_description', 'projectDescription', 'notes') || 'Discovery session booked.';

      const adminHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2 style="color: #0a2647;">[Supabase Trigger] New Discovery Call Booked</h2>
          <p><strong>Booking ID:</strong> ${id}</p>
          <p><strong>Company:</strong> ${companyName}</p>
          <p><strong>Contact:</strong> ${fullName} (${email})</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Date & Time:</strong> ${preferredDate} at ${preferredTime} (${timezone})</p>
          <p><strong>Google Meet Link:</strong> <a href="${meetLink}">${meetLink}</a></p>
          <p><strong>Project Details:</strong> ${projectDescription}</p>
        </div>
      `;

      sendEmailNotification('thewalgroupinfo@gmail.com', `[Supabase Trigger] Booking: ${companyName} (${id})`, adminHtml);
      dispatchedEmails.push('thewalgroupinfo@gmail.com');

      if (email) {
        const clientHtml = `
          <div style="font-family: sans-serif; padding: 20px;">
            <h2 style="color: #0a2647;">Discovery Call Confirmed - Wal Group</h2>
            <p>Dear ${fullName},</p>
            <p>Your discovery session with Wal Group has been logged successfully in our database:</p>
            <ul>
              <li><strong>Reference ID:</strong> ${id}</li>
              <li><strong>Date & Time:</strong> ${preferredDate} at ${preferredTime} (${timezone})</li>
              <li><strong>Meeting Link:</strong> <a href="${meetLink}">${meetLink}</a></li>
            </ul>
            <p>We look forward to connecting with you!</p>
            <br>
            <p>Best regards,<br><strong>Wal Group Operations</strong><br>thewalgroupinfo@gmail.com</p>
          </div>
        `;
        sendEmailNotification(email, `Discovery Call Confirmed - Wal Group (${id})`, clientHtml);
        dispatchedEmails.push(email);
      }
    }

    // 3. Table: job_applications / careers
    else if (table.includes('job') || table.includes('career') || table.includes('application')) {
      const id = getVal('id', 'application_id', 'applicationId') || `APP-${Date.now()}`;
      const fullName = getVal('full_name', 'fullName', 'name') || 'Candidate';
      const email = getVal('email');
      const phone = getVal('phone');
      const position = getVal('position', 'job_title', 'role') || 'Operations Specialist';
      const experienceYears = getVal('experience_years', 'experienceYears', 'experience') || 0;
      const resumeUrl = getVal('resume_url', 'resumeUrl');
      const resumeFileName = getVal('resume_file_name', 'resumeFileName') || 'Resume';

      const adminHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2 style="color: #0a2647;">[Supabase Trigger] New Job Application</h2>
          <p><strong>Application ID:</strong> ${id}</p>
          <p><strong>Candidate Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Position:</strong> ${position}</p>
          <p><strong>Experience:</strong> ${experienceYears} Years</p>
          ${resumeUrl ? `<p><strong>Resume:</strong> <a href="${resumeUrl}">${resumeFileName}</a></p>` : ''}
        </div>
      `;

      sendEmailNotification('thewalgroupinfo@gmail.com', `[Supabase Trigger] Job App: ${position} - ${fullName}`, adminHtml);
      dispatchedEmails.push('thewalgroupinfo@gmail.com');

      if (email) {
        const candidateHtml = `
          <div style="font-family: sans-serif; padding: 20px;">
            <h2 style="color: #0a2647;">Application Confirmation - Wal Group</h2>
            <p>Dear ${fullName},</p>
            <p>Thank you for submitting your job application for <strong>${position}</strong> at Wal Group. Your profile is recorded in our recruitment database.</p>
            <p>Our recruitment team will evaluate your experience and follow up if your profile aligns with our openings.</p>
            <br>
            <p>Best of luck,<br><strong>Wal Group HR & Talent Acquisition</strong><br>thewalgroupinfo@gmail.com</p>
          </div>
        `;
        sendEmailNotification(email, `Application Received - Wal Group (${position})`, candidateHtml);
        dispatchedEmails.push(email);
      }
    }

    // 4. Table: leads
    else if (table.includes('lead')) {
      const id = getVal('id', 'lead_id') || `LEAD-${Date.now()}`;
      const name = getVal('name', 'full_name', 'fullName') || 'Prospective Lead';
      const company = getVal('company', 'company_name', 'companyName') || 'N/A';
      const email = getVal('email');
      const phone = getVal('phone');
      const fleetSize = getVal('fleet_size', 'fleetSize');
      const score = getVal('score') || 'Warm';

      const adminHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2 style="color: #0a2647;">[Supabase Trigger] New Lead Logged</h2>
          <p><strong>Lead ID:</strong> ${id}</p>
          <p><strong>Lead Name:</strong> ${name}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Email:</strong> ${email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Fleet Size / Details:</strong> ${fleetSize || 'N/A'}</p>
          <p><strong>Lead Score:</strong> ${score}</p>
        </div>
      `;

      sendEmailNotification('thewalgroupinfo@gmail.com', `[Supabase Trigger] Lead Captured: ${company !== 'N/A' ? company : name} (${score})`, adminHtml);
      dispatchedEmails.push('thewalgroupinfo@gmail.com');
    }

    // 5. Table: tickets / support_tickets
    else if (table.includes('ticket')) {
      const id = getVal('id', 'ticket_id') || `WM-TICKET-${Date.now()}`;
      const fullName = getVal('full_name', 'fullName', 'name') || 'Client';
      const email = getVal('email');
      const phone = getVal('phone');
      const companyName = getVal('company_name', 'companyName', 'company');
      const department = getVal('department') || 'Technical Support';
      const subject = getVal('subject') || 'Support Request';
      const priority = getVal('priority') || 'Medium';
      const message = getVal('message') || 'Support ticket logged.';

      const adminHtml = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2 style="color: #0a2647;">[Supabase Trigger] New Support Ticket (${id})</h2>
          <p><strong>From:</strong> ${fullName} (${email})</p>
          <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
          <p><strong>Department:</strong> ${department} | <strong>Priority:</strong> ${priority}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f1f5f9; padding: 12px; border-left: 4px solid #0a2647;">${message}</blockquote>
        </div>
      `;

      sendEmailNotification('thewalgroupinfo@gmail.com', `[Supabase Trigger] Support Ticket (${id}): ${subject}`, adminHtml);
      dispatchedEmails.push('thewalgroupinfo@gmail.com');

      if (email) {
        const clientHtml = `
          <div style="font-family: sans-serif; padding: 20px;">
            <h2 style="color: #0a2647;">Support Ticket Logged - Wal Group</h2>
            <p>Dear ${fullName},</p>
            <p>Your support request <strong>"${subject}"</strong> has been assigned Ticket ID <strong>${id}</strong> in our ${department} system.</p>
            <p>Our operations team is actively investigating and will respond shortly.</p>
            <br>
            <p>Best regards,<br><strong>Wal Group Client Support</strong><br>thewalgroupinfo@gmail.com</p>
          </div>
        `;
        sendEmailNotification(email, `Support Ticket Logged - Wal Group (${id})`, clientHtml);
        dispatchedEmails.push(email);
      }
    } else {
      console.log(`[SUPABASE WEBHOOK] Unrecognized table "${table}". Event acknowledged without email trigger.`);
    }

    return res.json({
      success: true,
      processed: true,
      table,
      eventType,
      dispatchedEmails,
      message: 'Supabase database event successfully processed and email notifications dispatched.'
    });
  } catch (err: any) {
    console.error('[SUPABASE WEBHOOK EXCEPTION]', err);
    return res.status(500).json({ success: false, message: 'Failed to process Supabase database webhook event.' });
  }
});

// Get Bookings
app.get('/api/bookings', requireAdminAuth, (req, res) => {
  const { status, search, limit } = req.query;
  let bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);

  if (status && typeof status === 'string' && status !== 'All') {
    bookings = bookings.filter(b => b.status.toLowerCase() === status.toLowerCase());
  }

  if (search && typeof search === 'string' && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    bookings = bookings.filter(b => 
      b.id.toLowerCase().includes(q) ||
      b.companyName.toLowerCase().includes(q) ||
      b.fullName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q)
    );
  }

  if (limit) {
    bookings = bookings.slice(0, parseInt(limit as string, 10));
  }

  return res.json({ success: true, total: bookings.length, bookings });
});

// Update booking
app.patch('/api/bookings/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  const bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);
  const index = bookings.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  if (status) bookings[index].status = status;
  if (notes !== undefined) bookings[index].notes = notes;

  saveData(BOOKINGS_FILE, bookings);
  return res.json({ success: true, booking: bookings[index] });
});

// Delete booking
app.delete('/api/bookings/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  let bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);
  const initialLength = bookings.length;
  bookings = bookings.filter(b => b.id !== id);

  if (bookings.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  saveData(BOOKINGS_FILE, bookings);
  return res.json({ success: true, message: 'Booking deleted.' });
});

// Download ICS
app.get('/api/bookings/ics/:id', (req, res) => {
  const { id } = req.params;
  const bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);
  const booking = bookings.find(b => b.id === id);

  if (!booking) return res.status(404).send('Booking not found');

  const ics = generateICS(booking);
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${booking.id}-discovery-call.ics"`);
  return res.send(ics);
});

// Export CSV
app.get('/api/bookings/export-csv', requireAdminAuth, (_req, res) => {
  const bookings = loadData<BookingRecord[]>(BOOKINGS_FILE, []);
  
  const headers = [
    'Booking ID', 'Company Name', 'Industry', 'Country', 'Company Size', 
    'Client Name', 'Email', 'Phone', 'Job Title', 'Selected Services', 
    'Preferred Date', 'Preferred Time', 'Timezone', 'Meeting Type', 'Status', 'Meet Link', 'Created At'
  ];

  const rows = bookings.map(b => [
    `"${b.id}"`, `"${b.companyName.replace(/"/g, '""')}"`, `"${b.industry}"`,
    `"${b.country}"`, `"${b.companySize}"`, `"${b.fullName.replace(/"/g, '""')}"`,
    `"${b.email}"`, `"${b.phone}"`, `"${b.jobTitle.replace(/"/g, '""')}"`,
    `"${b.selectedServices.join(', ').replace(/"/g, '""')}"`, `"${b.preferredDate}"`,
    `"${b.preferredTime}"`, `"${b.timezone}"`, `"${b.meetingType}"`,
    `"${b.status}"`, `"${b.meetLink}"`, `"${b.createdAt}"`
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="wal-group-demo-bookings.csv"');
  return res.send(csvContent);
});

// 3. Direct Lead Endpoint
app.post('/api/leads', (req, res) => {
  const { name, company, email, phone, country, industry, fleetSize, teamSize, challenges, servicesOfInterest } = req.body;

  if (!email && !phone) {
    return res.status(400).json({ success: false, message: 'Please provide at least an email or phone number.' });
  }

  const leadId = `LEAD-${Date.now().toString(36).toUpperCase()}`;
  let score: 'Hot' | 'Warm' | 'Cold' = 'Warm';

  if (fleetSize || (servicesOfInterest && servicesOfInterest.length > 0)) {
    score = 'Hot';
  }

  const newLead: LeadRecord = {
    id: leadId,
    name,
    company,
    email,
    phone,
    country,
    industry,
    fleetSize,
    teamSize,
    challenges,
    servicesOfInterest: Array.isArray(servicesOfInterest) ? servicesOfInterest : [],
    score,
    scoreReason: 'Direct web lead form submission',
    status: 'New',
    createdAt: new Date().toISOString(),
    routedTo: 'thewalgroupinfo@gmail.com'
  };

  const leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  leads.unshift(newLead);
  saveData(LEADS_FILE, leads);

  // Persist to Supabase
  saveLeadToSupabase({
    id: newLead.id,
    name: newLead.name,
    company: newLead.company,
    email: newLead.email,
    phone: newLead.phone,
    country: newLead.country,
    industry: newLead.industry,
    fleetSize: newLead.fleetSize,
    teamSize: newLead.teamSize,
    challenges: newLead.challenges,
    servicesOfInterest: newLead.servicesOfInterest,
    score: newLead.score,
    scoreReason: newLead.scoreReason,
    sessionId: newLead.sessionId,
    status: newLead.status,
    routedTo: newLead.routedTo
  }).catch((err) => console.error('[Supabase Server Lead Save Error]', err));

  console.log(`[LEAD FORM SUBMITTED] ID: ${leadId} | Name: ${name} | Email: ${email}`);
  console.log(`Lead notification dispatched to: thewalgroupinfo@gmail.com`);

  return res.json({
    success: true,
    message: 'Thank you! Your information has been received.',
    leadId,
    routedTo: 'thewalgroupinfo@gmail.com'
  });
});

// Website Project Form Submission Route (Universal Website Enquiries)
app.post('/api/website-projects', async (req, res) => {
  try {
    const {
      packageName,
      packagePrice,
      fullName,
      companyName,
      email,
      phone,
      country,
      cityState,
      industry,
      aboutBusiness,
      goals,
      pages,
      hasWebsite,
      websiteUrl,
      hasLogo,
      hasContent,
      designStyle,
      inspiration,
      specificRequirements,
      timeline,
      confirmationAccepted
    } = req.body;

    if (!fullName || !companyName || !email || !phone || !country || !industry || !aboutBusiness || !goals || goals.length === 0) {
      return res.status(400).json({ success: false, message: 'Please complete all required fields.' });
    }

    // 1. Prepare structured database payload
    const structuredPayload = {
      package_name: packageName || 'Business Website',
      package_price: packagePrice || '$699',
      full_name: fullName.trim(),
      business_name: companyName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: country.trim(),
      city_state: cityState ? cityState.trim() : null,
      industry: industry.trim(),
      business_description: aboutBusiness.trim(),
      website_goals: Array.isArray(goals) ? goals : [goals],
      required_pages: Array.isArray(pages) ? pages : [pages],
      has_existing_website: hasWebsite === 'Yes' || hasWebsite === true,
      current_website_url: websiteUrl ? websiteUrl.trim() : null,
      has_logo: hasLogo || 'No',
      has_content: hasContent || 'No',
      design_style: designStyle || 'Clean & Professional',
      inspiration_url: inspiration ? inspiration.trim() : null,
      additional_requirements: specificRequirements ? specificRequirements.trim() : null,
      project_timeline: timeline || 'As soon as possible',
      confirmation_accepted: Boolean(confirmationAccepted),
      status: 'New'
    };

    // 2. Insert into Supabase dedicated table: website_project_requests
    const supabaseRes = await saveWebsiteProjectRequestToSupabase(structuredPayload);

    // 3. Fallback tracking ID if UUID not generated
    const projectId = supabaseRes.projectId || (supabaseRes.data?.id ? String(supabaseRes.data.id).substring(0, 13).toUpperCase() : `WAL-WEB-${Date.now().toString(36).toUpperCase()}`);

    // 4. Save to local website_projects.json file backup
    const newProjectRecord = {
      id: supabaseRes.data?.id || projectId,
      created_at: new Date().toISOString(),
      ...structuredPayload,
      updated_at: new Date().toISOString()
    };
    const projects = loadData<any[]>(WEBSITE_PROJECTS_FILE, []);
    projects.unshift(newProjectRecord);
    saveData(WEBSITE_PROJECTS_FILE, projects);

    // 5. Also log into leads.json for CRM compatibility
    const newLead: LeadRecord = {
      id: projectId,
      name: fullName,
      company: companyName,
      email,
      phone,
      country,
      industry,
      servicesOfInterest: [`Website Design: ${packageName} (${packagePrice})`],
      score: 'Hot',
      scoreReason: `Website Project Form Submission for ${packageName}`,
      status: 'New',
      createdAt: new Date().toISOString(),
      routedTo: 'thewalgroupinfo@gmail.com',
      notes: `Package: ${packageName} (${packagePrice})\nCity/State: ${cityState || 'N/A'}\nAbout: ${aboutBusiness}\nGoals: ${(goals || []).join(', ')}\nPages: ${(pages || []).join(', ')}\nExisting Website: ${hasWebsite === 'Yes' ? (websiteUrl || 'Yes') : 'No'}\nLogo: ${hasLogo}\nContent Ready: ${hasContent}\nStyle: ${designStyle || 'Not Specified'}\nInspiration: ${inspiration || 'None'}\nSpecific Needs: ${specificRequirements || 'None'}\nTimeline: ${timeline || 'Flexible'}`
    };
    const leads = loadData<LeadRecord[]>(LEADS_FILE, []);
    leads.unshift(newLead);
    saveData(LEADS_FILE, leads);

    // Also persist lead to Supabase leads table
    saveLeadToSupabase({
      id: newLead.id,
      name: newLead.name,
      company: newLead.company,
      email: newLead.email,
      phone: newLead.phone,
      country: newLead.country,
      industry: newLead.industry,
      servicesOfInterest: newLead.servicesOfInterest,
      score: newLead.score,
      scoreReason: newLead.scoreReason,
      status: newLead.status,
      routedTo: newLead.routedTo,
      notes: newLead.notes
    }).catch(err => console.error('[Supabase Lead Sync Error]', err));

    // Send Admin Email Notification
    const adminHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
        <div style="border-bottom: 2px solid #ff6600; padding-bottom: 16px; margin-bottom: 20px;">
          <h2 style="color: #041e42; margin: 0 0 6px 0; font-size: 22px;">New Website Project Inquiry</h2>
          <span style="background: #ff6600; color: #000; font-weight: bold; font-size: 12px; padding: 3px 8px; border-radius: 6px;">${packageName} — ${packagePrice}</span>
        </div>
        <p><strong>Project ID:</strong> ${projectId}</p>
        <p><strong>Client Name:</strong> ${fullName}</p>
        <p><strong>Company:</strong> ${companyName}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Phone / WhatsApp:</strong> <a href="tel:${phone}">${phone}</a></p>
        <p><strong>Location:</strong> ${cityState ? `${cityState}, ` : ''}${country}</p>
        <p><strong>Industry:</strong> ${industry}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <h3 style="color: #041e42; margin-top: 0; font-size: 16px;">About the Business</h3>
        <blockquote style="background: #f8fafc; padding: 12px; border-left: 4px solid #ff6600; margin: 0 0 16px 0; font-style: normal;">
          ${aboutBusiness}
        </blockquote>
        <p><strong>Website Goals:</strong> ${(goals || []).join(', ')}</p>
        <p><strong>Pages Needed:</strong> ${(pages || []).length > 0 ? (pages || []).join(', ') : 'Standard package scope'}</p>
        <p><strong>Existing Website:</strong> ${hasWebsite === 'Yes' ? (websiteUrl || 'Yes') : 'No'}</p>
        <p><strong>Has Logo:</strong> ${hasLogo}</p>
        <p><strong>Content Ready:</strong> ${hasContent}</p>
        <p><strong>Design Style:</strong> ${designStyle || 'Recommended by Wal Groups'}</p>
        <p><strong>Website Inspiration:</strong> ${inspiration || 'N/A'}</p>
        <p><strong>Specific Requirements:</strong> ${specificRequirements || 'N/A'}</p>
        <p><strong>Target Timeline:</strong> ${timeline || 'Flexible'}</p>
      </div>
    `;
    sendEmailNotification('thewalgroupinfo@gmail.com', `[New Project] ${packageName} — ${companyName} (${projectId})`, adminHtml);

    // Send Client Confirmation Email
    const clientHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1e293b; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0;">
        <h2 style="color: #041e42; margin-top: 0;">Project Request Received</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for contacting WAL GROUPS regarding your <strong>${packageName}</strong> (${packagePrice}).</p>
        <p>We’ve received your website project requirements. Our web engineering team is reviewing your details and will contact you directly via email or WhatsApp to discuss your project.</p>
        <div style="background: #f8fafc; border-left: 4px solid #041e42; padding: 12px; margin: 16px 0;">
          <p style="margin: 0 0 4px 0;"><strong>Project Reference:</strong> ${projectId}</p>
          <p style="margin: 0 0 4px 0;"><strong>Package:</strong> ${packageName} (${packagePrice})</p>
          <p style="margin: 0;"><strong>Company:</strong> ${companyName}</p>
        </div>
        <p>If you have any immediate questions, feel free to reach out to our team at <a href="mailto:thewalgroupinfo@gmail.com">thewalgroupinfo@gmail.com</a> or via WhatsApp.</p>
        <br />
        <p>Warm regards,<br /><strong>WAL GROUPS Web Engineering Division</strong><br />thewalgroupinfo@gmail.com</p>
      </div>
    `;
    sendEmailNotification(email, `We Received Your Website Project Request — WAL GROUPS (${projectId})`, clientHtml);

    console.log(`[WEBSITE PROJECT SUBMITTED] ID: ${projectId} | Pkg: ${packageName} | Name: ${fullName} | Company: ${companyName}`);

    return res.json({
      success: true,
      projectId,
      message: 'Project request received successfully.',
      data: {
        projectId,
        packageName,
        packagePrice,
        fullName,
        companyName,
        email,
        phone
      }
    });
  } catch (err: any) {
    console.error('[WEBSITE PROJECT API ERROR]', err);
    return res.status(500).json({ success: false, message: "We couldn't submit your request. Please check your information and try again." });
  }
});

// GET Website Project Requests (Admin API)
app.get('/api/website-project-requests', requireAdminAuth, async (req, res) => {
  try {
    // Attempt query from Supabase table
    const { data: supaData, error } = await supabase
      .from('website_project_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(supaData) && supaData.length > 0) {
      return res.json({ success: true, data: supaData });
    }

    // Fallback to local storage if Supabase table is empty or pending SQL execution
    const localProjects = loadData<any[]>(WEBSITE_PROJECTS_FILE, []);
    return res.json({ success: true, data: localProjects });
  } catch (err: any) {
    const localProjects = loadData<any[]>(WEBSITE_PROJECTS_FILE, []);
    return res.json({ success: true, data: localProjects });
  }
});

// PATCH Website Project Request Status (Admin API)
app.patch('/api/website-project-requests/:id/status', requireAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['New', 'Reviewing', 'Contacted', 'Proposal Sent', 'In Progress', 'Completed', 'Closed'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    // Update in Supabase (both dedicated table and leads table)
    await supabase
      .from('website_project_requests')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    await supabase
      .from('leads')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);

    // Update in local file
    const projects = loadData<any[]>(WEBSITE_PROJECTS_FILE, []);
    const idx = projects.findIndex(p => p.id === id || String(p.id).startsWith(id));
    if (idx !== -1) {
      projects[idx].status = status;
      projects[idx].updated_at = new Date().toISOString();
      saveData(WEBSITE_PROJECTS_FILE, projects);
    }

    return res.json({ success: true, message: 'Status updated successfully' });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: 'Failed to update status' });
  }
});

// DELETE Website Project Request (Admin API)
app.delete('/api/website-project-requests/:id', requireAdminAuth, async (req, res) => {
  try {
    const { id } = req.params;

    // Delete in Supabase (both dedicated table and leads table)
    await supabase
      .from('website_project_requests')
      .delete()
      .eq('id', id);

    await supabase
      .from('leads')
      .delete()
      .eq('id', id);

    // Delete in local file
    let projects = loadData<any[]>(WEBSITE_PROJECTS_FILE, []);
    projects = projects.filter(p => p.id !== id && !String(p.id).startsWith(id));
    saveData(WEBSITE_PROJECTS_FILE, projects);

    return res.json({ success: true, message: 'Project request deleted' });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: 'Failed to delete project request' });
  }
});

// GET Leads (Admin with search and filter)
app.get('/api/leads', requireAdminAuth, (req, res) => {
  let leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  const { search, status } = req.query;

  if (status && typeof status === 'string' && status !== 'All') {
    leads = leads.filter(l => l.status === status || l.score === status);
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    leads = leads.filter(l =>
      l.id.toLowerCase().includes(q) ||
      (l.name && l.name.toLowerCase().includes(q)) ||
      (l.email && l.email.toLowerCase().includes(q)) ||
      (l.company && l.company.toLowerCase().includes(q)) ||
      (l.phone && l.phone.toLowerCase().includes(q))
    );
  }

  return res.json({ success: true, total: leads.length, leads });
});

// PATCH Lead Status / Notes (Admin)
app.patch('/api/leads/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status, notes, score } = req.body;

  const leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  const index = leads.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Lead record not found.' });
  }

  if (status) leads[index].status = status;
  if (score) leads[index].score = score;
  if (notes !== undefined) (leads[index] as any).notes = notes;

  saveData(LEADS_FILE, leads);
  return res.json({ success: true, lead: leads[index] });
});

// DELETE Lead Record (Admin)
app.delete('/api/leads/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  let leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  const initialLength = leads.length;
  leads = leads.filter(l => l.id !== id);

  if (leads.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Lead record not found.' });
  }

  saveData(LEADS_FILE, leads);
  return res.json({ success: true, message: 'Lead deleted successfully.' });
});

// GET Export Leads CSV
app.get('/api/leads/export-csv', requireAdminAuth, (_req, res) => {
  const leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  const headers = ['Lead ID', 'Name', 'Company', 'Email', 'Phone', 'Country', 'Industry', 'Fleet Size', 'Score', 'Status', 'Created At'];
  const rows = leads.map(l => [
    l.id,
    l.name || '',
    l.company || '',
    l.email || '',
    l.phone || '',
    l.country || '',
    l.industry || '',
    l.fleetSize || '',
    l.score || 'Warm',
    l.status || 'New',
    l.createdAt
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="wal-group-leads.csv"');
  return res.send(csvContent);
});

// GET Export Leads JSON
app.get('/api/leads/export-json', requireAdminAuth, (_req, res) => {
  const leads = loadData<LeadRecord[]>(LEADS_FILE, []);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename="wal-group-leads.json"');
  return res.send(JSON.stringify(leads, null, 2));
});

// GET Google Analytics 4 Report (Admin only — server-side service account proxy)
app.get('/api/admin/analytics', requireAdminAuth, async (req, res) => {
  try {
    const range = typeof req.query.range === 'string' ? req.query.range : '30d';
    const bypassCache = req.query.refresh === '1';
    const report = await fetchGa4AnalyticsReport(range, { bypassCache });
    return res.json(report);
  } catch (err: any) {
    console.error('[GA4 Analytics API Error]', err?.message || err);
    return res.status(502).json({
      success: false,
      message:
        'Unable to fetch data from Google Analytics 4. Verify your GA4 Property ID, service account permissions, and that the Google Analytics Data API is enabled.',
    });
  }
});

// Dedicated Brochure PDF Delivery Route (Chrome, Firefox, Safari, Edge compatible)
app.get('/brochures/:filename', (req, res, next) => {
  try {
    const filename = decodeURIComponent(req.params.filename);
    const brochuresDir = path.join(process.cwd(), 'public', 'brochures');
    const safePath = path.resolve(brochuresDir, filename);

    if (!safePath.startsWith(brochuresDir) || !fs.existsSync(safePath)) {
      return next();
    }

    const stat = fs.statSync(safePath);
    const isDownload = req.query.download === '1' || req.query.dl === '1';

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="${filename.replace(/"/g, '')}"`
    );

    const stream = fs.createReadStream(safePath);
    stream.pipe(res);
  } catch (err) {
    console.error('Error serving brochure PDF:', err);
    next(err);
  }
});

// SEO: Dynamic Robots.txt
app.get('/robots.txt', (req, res) => {
  const host = req.get('host') || 'walgroup.com';
  const protocol = req.protocol || 'https';
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin

Sitemap: ${protocol}://${host}/sitemap.xml
`;
  res.type('text/plain').send(robotsTxt);
});

// SEO: Dynamic XML Sitemap
app.get('/sitemap.xml', (req, res) => {
  const host = req.get('host') || 'walgroup.com';
  const protocol = req.protocol || 'https';
  const baseUrl = `${protocol}://${host}`;

  const routes = [
    '',
    '/about',
    '/services',
    '/services/website-design',
    '/services/dsp-dispatch',
    '/services/dsp-accounting',
    '/services/dsp-hr',
    '/services/afp-dispatch',
    '/services/digital-marketing',
    '/services/procurement-operations-support',
    '/success-stories',
    '/careers',
    '/contact',
    '/raise-ticket',
    '/terms',
    '/privacy'
  ];

  const now = new Date().toISOString();
  const xmlUrls = routes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '' ? '1.0' : route.startsWith('/services') ? '0.8' : '0.6'}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlUrls}
</urlset>`;

  res.type('application/xml').send(sitemapXml);
});

// Dynamic Image Resizing & WebP Conversion Endpoints
app.get('/api/optimize-image', handleImageOptimization);
app.get('/api/images', handleImageOptimization);

// Transparent middleware for direct image requests under /images/*:
// Handles on-the-fly resizing (?w=400), quality (?q=75), WebP format negotiation
app.get('/images/*', (req, res, next) => {
  const hasResizeParams = req.query.w || req.query.width || req.query.h || req.query.height || req.query.q || req.query.format || req.query.fm;
  if (hasResizeParams) {
    req.query.url = req.path;
    return handleImageOptimization(req, res);
  }

  // Transparent WebP negotiation for legacy .jpg/.png requests when browser supports image/webp
  const accept = req.headers.accept || '';
  if (accept.includes('image/webp')) {
    const ext = path.extname(req.path).toLowerCase();
    if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
      const webpRelative = req.path.slice(0, -ext.length) + '.webp';
      const webpDiskPath = path.join(process.cwd(), 'public', webpRelative.replace(/^\//, ''));
      if (fs.existsSync(webpDiskPath)) {
        res.type('image/webp');
        res.set('Cache-Control', 'public, max-age=31536000, immutable');
        res.set('Vary', 'Accept');
        return res.sendFile(webpDiskPath);
      }
    }
  }
  next();
});

// Vite & Static file handling
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(
      express.static(distPath, {
        index: false,
        setHeaders: (res, filePath) => {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (normalized.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (
            /(?:favicon|apple-touch-icon|icon-(?:192|512)|site\.webmanifest)/i.test(normalized)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=300, must-revalidate');
          } else if (
            /\.(png|jpe?g|webp|avif|svg|ico|woff2?|mjs|webmanifest)$/i.test(normalized)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

if (process.env.NODE_ENV !== 'test' && !process.env.VITEST) {
  startServer();
}

export { app };
