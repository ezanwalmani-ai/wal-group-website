import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { JobApplication } from '../types';
import { EmailLink } from '../components/EmailLink';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';
import {
  CheckCircle2,
  Upload,
  ArrowRight,
  AlertCircle,
  Loader2,
  FileText,
  X,
} from 'lucide-react';
import { saveJobApplicationToSupabase, uploadResumeToSupabaseStorage } from '../lib/supabase';
import officeInteriorImg from '../assets/images/bengaluru_office_interior_1798018885940.jpg';

interface Props {
  navigate: (path: string) => void;
}

const CULTURE_PILLARS = [
  {
    num: '01',
    title: 'Remote-First Flexibility',
    desc: 'Work from anywhere with structured shifts, equipment support, and leadership that values ownership over micromanagement.',
  },
  {
    num: '02',
    title: 'US Client Exposure',
    desc: 'Build hands-on expertise inside Amazon DSP, Amazon Relay, QuickBooks, ADP, and enterprise operations workflows.',
  },
  {
    num: '03',
    title: 'Clear Career Growth',
    desc: 'Regular performance reviews, certification support, and a direct path from specialist to team lead and operations manager.',
  },
];

const OPEN_ROLES = [
  {
    role: 'Dispatch Support Specialist',
    team: 'DSP & AFP Operations',
    mode: 'Remote · Full-time',
  },
  {
    role: 'Accounting & Payroll Specialist',
    team: 'Finance & Compliance',
    mode: 'Remote · Full-time',
  },
  {
    role: 'HR Recruitment Specialist',
    team: 'People & Hiring',
    mode: 'Remote · Full-time',
  },
  {
    role: 'Digital Marketing Specialist',
    team: 'Growth & Brand',
    mode: 'Hybrid · Full-time',
  },
  {
    role: 'Website Developer',
    team: 'Web Engineering',
    mode: 'Remote / Hybrid',
  },
  {
    role: 'Virtual Assistant',
    team: 'Executive Support',
    mode: 'Remote · Full-time',
  },
];

export const CareersPage: React.FC<Props> = ({ navigate }) => {
  const [uploading, setUploading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<JobApplication | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedinUrl: '',
    position: 'Dispatch Support Specialist',
    experienceYears: '3',
    currentCompany: '',
    noticePeriod: 'Immediately available',
    expectedSalary: '',
    coverLetter: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        setSubmitError('Resume file size must be less than 10MB.');
        return;
      }
      setSelectedFile(file);
      setSubmitError('');
    }
  };

  const handleSelectRole = (position: string) => {
    setFormData((prev) => ({ ...prev, position }));
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploading) return;

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.expectedSalary.trim()
    ) {
      setSubmitError('Please complete all required fields.');
      return;
    }

    if (!selectedFile) {
      setSubmitError('Please attach your resume file (PDF, DOC, DOCX up to 10MB).');
      return;
    }

    setSubmitError('');
    setUploading(true);

    let resumeUrl = '';
    const resumeFileName = selectedFile.name;

    try {
      const uploadRes = await uploadResumeToSupabaseStorage(selectedFile);
      if (!uploadRes.success) {
        setSubmitError(uploadRes.error || 'Failed to upload resume file.');
        setUploading(false);
        return;
      }
      resumeUrl = uploadRes.url || '';
    } catch (err: any) {
      console.error('Resume upload error:', err);
      setSubmitError('Failed to upload resume. Please try again.');
      setUploading(false);
      return;
    }

    const appId = `WM-APP-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowISO = new Date().toISOString();

    const app: JobApplication = {
      id: appId,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      linkedinUrl: formData.linkedinUrl,
      position: formData.position,
      experienceYears: parseInt(formData.experienceYears) || 0,
      currentCompany: formData.currentCompany,
      noticePeriod: formData.noticePeriod,
      expectedSalary: formData.expectedSalary,
      resumeFileName,
      coverLetter: formData.coverLetter,
      appliedAt: nowISO,
      status: 'New',
    };

    try {
      const res = await saveJobApplicationToSupabase({
        ...app,
        resumeUrl,
      });

      if (!res.success) {
        setSubmitError(
          res.error ||
            'Failed to submit job application to database. Please check your connection and try again.'
        );
        setUploading(false);
        return;
      }

      const existing = JSON.parse(
        localStorage.getItem('wal_groups_careers') || localStorage.getItem('walmani_careers') || '[]'
      );
      existing.unshift(app);
      localStorage.setItem('wal_groups_careers', JSON.stringify(existing));

      fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...app,
          resumeUrl,
        }),
      }).catch((err) => console.error('Server email trigger error:', err));

      setSubmittedApp(app);
    } catch (err: any) {
      console.error('Supabase career app save error:', err);
      setSubmitError(err?.message || 'An unexpected error occurred while saving your application.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* 1. SPLIT EDITORIAL HERO */}
      <section className="bg-[#000000] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-6 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                CAREERS · REMOTE &amp; HYBRID
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Build Your Career With
              </RevealMask>{' '}
              <RevealMask immediate delay={0.2} duration={0.72}>
                <span className="text-[#ff7700]">WAL GROUP.</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Join reliable operators supporting US logistics fleets, finance teams, and growing
              service businesses — with room to take real ownership from day one.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={() =>
                  formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <EmailLink
                email="thewalgroupinfo@gmail.com"
                label="HR &amp; Careers Desk"
              />
            </motion.div>
          </LineSyncColumn>

          <LineSyncColumn role="glide" intensity={0.85} className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.18, ease: MOTION_EASE }}
              className="rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src={officeInteriorImg}
                alt="WAL GROUP operations team in Bengaluru"
                loading="eager"
                decoding="async"
                width={1200}
                height={900}
                className="w-full h-auto aspect-[4/3] object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </motion.div>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. WHY WORK WITH US (OPEN HAIRLINE COLUMNS) */}
      <ScrollSheet
        className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
              Why WAL GROUP
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              <BaselineRow>
                <BaselineSegment index={0} total={3}>Good people,</BaselineSegment>{' '}
                <BaselineSegment index={1} total={3}>clear standards,</BaselineSegment>{' '}
                <BaselineSegment index={2} total={3}>real growth.</BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {CULTURE_PILLARS.map((perk, idx) => (
              <LineSyncItem
                key={perk.num}
                lane={idx}
                className="pt-6 border-t border-white/15 space-y-3"
              >
                <span className="text-xs font-bold text-[#ff7700] tabular-nums">{perk.num}</span>
                <h3 className="text-lg font-bold text-white">{perk.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{perk.desc}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 3. OPEN TRACKS (CLEAN EDITORIAL LIST) */}
      <ScrollSheet
        className="z-[2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                Current Openings
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>Roles We</BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>Hire For</BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <p className="text-sm text-slate-400">
              Select a role to pre-fill your application below.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {OPEN_ROLES.map((item) => (
              <button
                key={item.role}
                type="button"
                onClick={() => handleSelectRole(item.role)}
                className="w-full py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 text-left group cursor-pointer transition-colors"
              >
                <div className="sm:w-5/12">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#ff7700] transition-colors">
                    {item.role}
                  </h3>
                </div>
                <div className="text-sm text-slate-400 sm:w-4/12">{item.team}</div>
                <div className="flex items-center justify-between sm:justify-end gap-4 sm:w-3/12 text-xs font-medium text-slate-400">
                  <span>{item.mode}</span>
                  <ArrowRight className="w-4 h-4 text-[#ff7700] transition-transform group-hover:translate-x-1 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* 4. APPLICATION FORM (SPLIT LAYOUT) */}
      <ScrollSheet
        className="z-[3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10 scroll-mt-20"
        scaleInner={false}
      >
        <div
          ref={formSectionRef}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
              Submit Profile
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              <BaselineRow>
                <BaselineSegment index={0} total={2}>Apply to</BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>WAL GROUP</BaselineSegment>
              </BaselineRow>
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Share your experience and attach your resume. Our hiring team reviews every
              application and responds within 5–7 business days.
            </p>
            <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-400">
              <p className="font-semibold text-white">Direct recruitment contact</p>
              <EmailLink email="thewalgroupinfo@gmail.com" />
              <p className="pt-2">Equal Opportunity Employer · Confidential review</p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8">
            {!submittedApp ? (
              <form
                onSubmit={handleApplicationSubmit}
                className="p-6 sm:p-10 rounded-2xl bg-[#0a0a0c] border border-white/10 space-y-8"
              >
                {submitError && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* 01 Personal Details */}
                <div className="space-y-4 border-b border-white/10 pb-8">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#ff7700] tabular-nums">01</span>
                    <h3 className="text-base font-bold text-white">Personal Details</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Full Name <span className="text-[#ff7700]">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Priya Sharma"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Email Address <span className="text-[#ff7700]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. priya.sharma@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Direct Phone Number <span className="text-[#ff7700]">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Current Location / City
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Bengaluru, Karnataka"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      LinkedIn Profile URL
                    </label>
                    <input
                      type="url"
                      name="linkedinUrl"
                      value={formData.linkedinUrl}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                    />
                  </div>
                </div>

                {/* 02 Position & Experience */}
                <div className="space-y-4 border-b border-white/10 pb-8">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#ff7700] tabular-nums">02</span>
                    <h3 className="text-base font-bold text-white">
                      Position &amp; Experience
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Target Position <span className="text-[#ff7700]">*</span>
                      </label>
                      <select
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      >
                        <option value="Dispatch Support Specialist">
                          Dispatch Support Specialist
                        </option>
                        <option value="Accounting & Payroll Specialist">
                          Accounting &amp; Payroll Specialist
                        </option>
                        <option value="HR Recruitment Specialist">HR Recruitment Specialist</option>
                        <option value="Digital Marketing Specialist">
                          Digital Marketing Specialist
                        </option>
                        <option value="Website Developer">Website Developer</option>
                        <option value="Virtual Assistant">Virtual Assistant</option>
                        <option value="Team Lead">Operations Team Lead</option>
                        <option value="Operations Manager">Operations Manager</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Relevant Experience <span className="text-[#ff7700]">*</span>
                      </label>
                      <select
                        name="experienceYears"
                        value={formData.experienceYears}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      >
                        <option value="1">0 – 1 Years (Entry Level / Fresh Graduate)</option>
                        <option value="3">2 – 3 Years (Associate / Experienced)</option>
                        <option value="5">4 – 6 Years (Mid-Senior / Specialist)</option>
                        <option value="8">7+ Years (Senior Lead / Managerial)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Current Company / Employer
                      </label>
                      <input
                        type="text"
                        name="currentCompany"
                        value={formData.currentCompany}
                        onChange={handleChange}
                        placeholder="e.g. Amazon / Genpact / Freelance"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300">
                        Notice Period <span className="text-[#ff7700]">*</span>
                      </label>
                      <select
                        name="noticePeriod"
                        value={formData.noticePeriod}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      >
                        <option value="Immediately available">Immediately Available</option>
                        <option value="15 days">15 Days Notice</option>
                        <option value="30 days">30 Days Notice</option>
                        <option value="45 days">45 Days Notice</option>
                        <option value="60+ days">60+ Days Notice</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Expected Annual Compensation (CTC) <span className="text-[#ff7700]">*</span>
                    </label>
                    <input
                      type="text"
                      name="expectedSalary"
                      required
                      value={formData.expectedSalary}
                      onChange={handleChange}
                      placeholder="e.g. ₹ 6,00,000 PA / $35,000 USD"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                    />
                  </div>
                </div>

                {/* 03 Resume & Notes */}
                <div className="space-y-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-[#ff7700] tabular-nums">03</span>
                    <h3 className="text-base font-bold text-white">Resume &amp; Notes</h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Upload Resume / CV (PDF, DOC, DOCX up to 10MB){' '}
                      <span className="text-[#ff7700]">*</span>
                    </label>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {selectedFile ? (
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-[#ff7700]/60 text-xs">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-[#ff7700] accent-icon" />
                          <div>
                            <span className="font-bold text-white block">{selectedFile.name}</span>
                            <span className="text-slate-400 text-[11px]">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedFile(null)}
                          aria-label="Remove resume file"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border border-dashed border-white/20 hover:border-[#ff7700] rounded-xl p-8 text-center cursor-pointer transition-colors bg-white/[0.02] hover:bg-white/[0.04]"
                      >
                        <Upload className="w-7 h-7 text-[#ff7700] accent-icon mx-auto mb-2.5" />
                        <p className="text-sm font-semibold text-white">
                          Click to upload your resume
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          PDF, DOC, or DOCX — up to 10MB
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      Cover Letter or Note to Hiring Manager
                    </label>
                    <textarea
                      name="coverLetter"
                      rows={4}
                      value={formData.coverLetter}
                      onChange={handleChange}
                      placeholder="Highlight relevant logistics software experience, certifications, or shift availability..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors resize-y"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-400 text-center">
                    All candidate details are kept strictly confidential.
                  </p>
                </div>
              </form>
            ) : (
              <div className="p-8 sm:p-10 rounded-2xl bg-[#0a0a0c] border border-emerald-500/30 text-center space-y-5">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-2xl font-bold text-white">Application Received</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-semibold">{submittedApp.fullName}</span>.
                  Your application for{' '}
                  <span className="text-[#ff7700] font-semibold">{submittedApp.position}</span> has
                  been sent to our hiring team.
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 inline-block text-left text-xs space-y-1.5">
                  <div>
                    <span className="text-slate-400">Reference ID:</span>{' '}
                    <span className="text-[#ff7700] font-mono font-bold">{submittedApp.id}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Position:</span>{' '}
                    <span className="text-white">{submittedApp.position}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Email:</span>{' '}
                    <span className="text-white">{submittedApp.email}</span>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 text-sm font-bold py-3 px-7 rounded-xl transition-colors cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
