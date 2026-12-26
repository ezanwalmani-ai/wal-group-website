import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { LineSyncGroup, LineSyncColumn } from '../components/LineSyncGrid';

interface Props {
  navigate: (path: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    num: '01',
    title: 'Introduction',
    body: 'At Wal Group, we prioritize protecting personal data and corporate operational records. This policy explains how we collect, store, and process data for clients, job applicants, and website visitors.',
  },
  {
    num: '02',
    title: 'Information We Collect',
    body: 'Personal Data: Names, business emails, phone numbers, corporate addresses. Applicant Data: Resumes, employment histories, certifications, salary expectations. Support Records: Support tickets, timecard exception records, and operational inquiries.',
  },
  {
    num: '03',
    title: 'How We Collect Information',
    body: 'We collect information directly submitted via contact forms, job applications, support ticket filings, and through essential web analytics.',
  },
  {
    num: '04',
    title: 'How We Use Information',
    body: 'Information is used exclusively to deliver dispatch support, process payroll, facilitate driver recruitment, review job applications, and fulfill support tickets.',
  },
  {
    num: '05',
    title: 'Information Sharing',
    body: 'We do not sell personal data. Data is shared with client-authorized integrations (e.g. ADP, SmartRecruiters, QuickBooks) strictly for operational fulfillment.',
  },
  {
    num: '06',
    title: 'Data Security',
    body: 'We implement AES-256 encryption for data at rest and TLS 1.3 for data in transit, alongside strict role-based access control (RBAC) across all support shifts.',
  },
  {
    num: '07',
    title: 'Data Retention',
    body: 'Driver and candidate files are retained in compliance with Amazon requirements or applicable local labor statutory periods.',
  },
  {
    num: '08',
    title: 'Your Rights',
    body: 'You have the right to request access to your personal data, request correction of inaccuracies, or request deletion of job application data.',
  },
  {
    num: '09',
    title: 'Cookies and Tracking',
    body: 'We use essential browser storage needed for core site routing, theme preferences, and security.',
  },
  {
    num: '10',
    title: "Children's Privacy",
    body: 'Our website and services are intended exclusively for commercial entities and individuals aged 18 and older.',
  },
  {
    num: '11',
    title: 'International Data Transfers',
    body: 'Information processed by our teams in India adheres to GDPR-aligned data processor standards and strict client confidentiality commitments.',
  },
  {
    num: '12',
    title: 'Changes to Privacy Policy',
    body: 'Any updates to this policy will be published on this page with an updated effective date.',
  },
];

export const PrivacyPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-[#000000] min-h-screen">
      {/* 1. EDITORIAL HERO */}
      <section className="bg-[#000000] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-8 space-y-4">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                DATA GOVERNANCE
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Privacy <span className="text-[#ff7700]">Policy.</span>
              </RevealMask>
            </h1>
          </LineSyncColumn>
          <LineSyncColumn role="glide" intensity={0.5} className="lg:col-span-4 lg:text-right">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: MOTION_EASE }}
              className="text-sm text-slate-400"
            >
              Effective Date: July 24, 2026 · WAL GROUP
            </motion.p>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. OPEN EDITORIAL POLICY LIST */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 accent-icon" />
            <span>Back to Home</span>
          </button>

          <div className="divide-y divide-white/10 border-t border-white/10">
            {PRIVACY_SECTIONS.map((sec) => (
              <div
                key={sec.num}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="text-xs font-bold text-[#ff7700] tabular-nums">{sec.num}</span>
                  <h2 className="text-base font-bold text-white">{sec.title}</h2>
                </div>
                <p className="md:col-span-8 text-sm text-slate-300 leading-relaxed max-w-3xl">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start">
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="text-xs font-bold text-[#ff7700] tabular-nums">13</span>
                <h2 className="text-base font-bold text-white">Contact Information</h2>
              </div>
              <p className="md:col-span-8 text-sm text-slate-300 leading-relaxed max-w-3xl">
                For privacy and data governance inquiries, contact{' '}
                <a
                  href="mailto:thewalgroupinfo@gmail.com"
                  className="text-[#ff7700] underline font-medium"
                >
                  thewalgroupinfo@gmail.com
                </a>{' '}
                or write to: 55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru,
                Karnataka 560038, India.
              </p>
            </div>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
