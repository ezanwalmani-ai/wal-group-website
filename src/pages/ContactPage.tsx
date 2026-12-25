import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MotionSection } from '../components/MotionSection';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { DiscoveryCallWizard } from '../components/DiscoveryCallWizard';
import { InteractiveOfficeLocations } from '../components/InteractiveOfficeLocations';
import { EmailLink } from '../components/EmailLink';
import { InstagramLink } from '../components/InstagramLink';
import { SocialConnectButtons } from '../components/SocialConnectButtons';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  Calendar, 
  AlertCircle,
  Loader2,
  Building2,
  User,
  MessageSquare
} from 'lucide-react';
import { saveContactSubmissionToSupabase, saveLeadToSupabase } from '../lib/supabase';

interface Props {
  navigate: (path: string) => void;
}

export const ContactPage: React.FC<Props> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<'wizard' | 'message'>('wizard');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [lastSubmittedSubject, setLastSubmittedSubject] = useState('');
  const [lastSubmittedEmail, setLastSubmittedEmail] = useState('');
  const [lastTargetEmail, setLastTargetEmail] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    subject: 'Sales Question',
    message: ''
  });

  // Unified Contact Routing
  const getRoutedEmail = (_subj: string): 'thewalgroupinfo@gmail.com' => {
    return 'thewalgroupinfo@gmail.com';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitError('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const targetEmail = getRoutedEmail(formData.subject || 'Sales Question');
    setLastSubmittedSubject(formData.subject || 'Sales Question');
    setLastSubmittedEmail(formData.email || '');
    setLastTargetEmail(targetEmail);

    let supabaseSaved = false;
    let serverSaved = false;

    try {
      // 1. Attempt direct Supabase save
      try {
        const res = await saveContactSubmissionToSupabase({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.companyName,
          subject: formData.subject,
          message: formData.message,
          targetEmail
        });
        supabaseSaved = Boolean(res?.success);
        if (supabaseSaved) {
          saveLeadToSupabase({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            company: formData.companyName,
            service: formData.subject,
            source: 'Contact Page Direct Message',
            challenges: formData.message,
            status: 'New'
          }).catch(() => {});
        }
      } catch {
        supabaseSaved = false;
      }

      // 2. Always notify backend API (also provides graceful server-side fallback storage)
      try {
        const apiRes = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            companyName: formData.companyName,
            subject: formData.subject,
            message: formData.message,
            targetEmail
          })
        });
        if (apiRes.ok) {
          const json = await apiRes.json().catch(() => ({}));
          serverSaved = Boolean(json?.success);
        }
      } catch {
        serverSaved = false;
      }

      if (!supabaseSaved && !serverSaved) {
        setSubmitError('Unable to send your message right now. Please try again or reach us on WhatsApp at +91 9481078663.');
        return;
      }

      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* Hero */}
      <section className="bg-[#000000] text-white pt-20 pb-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,119,0,0.08),transparent_65%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <RevealMask immediate tilt={0.8} duration={0.55}>
            <p className="text-xs sm:text-sm font-bold text-[#ff7700] uppercase tracking-widest">
              Get In Touch &amp; Consult
            </p>
          </RevealMask>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            <RevealMask immediate delay={0.08} tilt={1.4} duration={0.7}>
              Contact <span className="text-[#ff7700]">Us</span>
            </RevealMask>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: MOTION_EASE }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal"
          >
            Schedule a Discovery Call or send a direct message to our operations team.
          </motion.p>

          {/* Tab Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: MOTION_EASE }}
            className="inline-flex p-1 rounded-xl bg-white/5 border border-white/15 mt-4 gap-1.5"
          >
            <button
              type="button"
              onClick={() => setActiveTab('wizard')}
              className={`relative px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === 'wizard'
                  ? 'text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {activeTab === 'wizard' && (
                <motion.span
                  layoutId="contactTabPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#ff7700] -z-0"
                />
              )}
              <Calendar className="w-4 h-4 shrink-0 relative z-10" />
              <span className="relative z-10">Discovery Call Wizard</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('message')}
              className={`relative px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === 'message'
                  ? 'text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {activeTab === 'message' && (
                <motion.span
                  layoutId="contactTabPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#ff7700] -z-0"
                />
              )}
              <Send className="w-4 h-4 shrink-0 relative z-10" />
              <span className="relative z-10">Direct Message</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Main Form Section */}
      <MotionSection
        className="z-[1] bg-[#000000] border-t border-white/10"
        innerClassName="py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'wizard' ? (
              <motion.div
                key="contact-wizard"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                <DiscoveryCallWizard navigate={navigate} />
              </motion.div>
            ) : (
              <motion.div
                key="contact-message"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
              
              {/* Direct Message Form (7 cols) */}
              <div className="lg:col-span-7 glass-panel p-6 sm:p-8 shadow-2xl rounded-3xl border border-white/10">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-white/10 pb-4">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#ff7700]" />
                        Direct Message to Leadership
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        Send a message directly to our operational desks. We typically respond within 2 business hours.
                      </p>
                    </div>

                    {submitError && (
                      <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#ff7700]" />
                          Full Name <span className="text-[#ff7700]">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#ff7700]" />
                          Business Email <span className="text-[#ff7700]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. john@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#ff7700]" />
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +1 (555) 000-0000"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-[#ff7700]" />
                          Company / DSP Name
                        </label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="e.g. Apex Express / FastLine DSP"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Subject Category <span className="text-[#ff7700]">*</span>
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      >
                        <option value="Sales Question">Sales &amp; Discovery Question</option>
                        <option value="Support Request">Support Request &amp; Operational Assistance</option>
                        <option value="Existing Client Support">Existing Client Account &amp; Billing</option>
                        <option value="Partnership Opportunity">Partnership &amp; Vendor Inquiry</option>
                        <option value="Careers Question">Careers &amp; Recruitment Inquiry</option>
                        <option value="General Inquiry">General Corporate Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Message <span className="text-[#ff7700]">*</span>
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe how we can assist your operation, station locations, or specific questions..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors resize-y"
                      ></textarea>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-xl bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Send Direct Message</span>
                          </>
                        )}
                      </button>
                      <p className="text-[11px] text-slate-500 text-center mt-2">
                        Your inquiry will be encrypted and instantly routed to the dedicated operational queue.
                      </p>
                    </div>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-950/40 border border-emerald-500/30 p-8 rounded-2xl text-center space-y-4"
                  >
                    <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                    <h3 className="text-2xl font-bold text-white">Message Sent &amp; Routed Successfully!</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you for reaching out to Wal Group. Your inquiry for <span className="text-[#ff7700] font-bold">{lastSubmittedSubject}</span> has been routed to <span className="text-white font-mono font-bold underline">{lastTargetEmail}</span>. A member of our executive team will respond to {lastSubmittedEmail} within 2 business hours.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          companyName: '',
                          subject: 'Sales Question',
                          message: ''
                        });
                      }}
                      className="mt-4 bg-[#ff6600] text-black font-bold text-xs py-3 px-6 rounded-xl shadow-lg cursor-pointer"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                )}
              </div>

              {/* Sidebar Info (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="glass-panel p-6 sm:p-8 space-y-6 rounded-3xl border border-white/10">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-3">Corporate Headquarters</h3>
                  <div className="space-y-4 text-sm text-slate-300">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#ff6600]/10 text-[#ff6600] mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-white">United States Office</p>
                        <p className="text-xs text-slate-400">1309 Coffeen Avenue STE 1200, Sheridan, Wyoming 82801</p>
                        <p className="text-[10px] text-slate-500 mt-1">Mon - Fri: 8:00 AM - 6:00 PM MST</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#ff6600]/10 text-[#ff6600] mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-white">India Operations Center</p>
                        <p className="text-xs text-slate-400">55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru, Karnataka 560038</p>
                        <p className="text-[10px] text-slate-500 mt-1">24/7/365 Continuous Logistics Dispatch Hub</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 sm:p-8 space-y-4 rounded-3xl border border-white/10">
                  <h3 className="text-lg font-bold text-white border-b border-white/10 pb-3">Direct Dispatch Inquiries</h3>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-white/5">
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#ff6600]" />
                        <span className="text-slate-300">Email:</span>
                      </div>
                      <EmailLink email="thewalgroupinfo@gmail.com" />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-black/40 border border-white/5">
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#ff6600]" />
                        <span className="text-slate-300">Official Phone &amp; WhatsApp:</span>
                      </div>
                      <a href="tel:+919481078663" className="text-white font-mono font-bold hover:text-[#ff6600]">
                        +91 9481078663
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="glass-panel p-6 border border-white/10 text-center space-y-3 rounded-3xl">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stay Connected</p>
                  <div className="flex items-center justify-center">
                    <SocialConnectButtons />
                  </div>
                </div>
              </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </MotionSection>

      {/* Interactive Global Locations */}
      <InteractiveOfficeLocations />
    </div>
  );
};
