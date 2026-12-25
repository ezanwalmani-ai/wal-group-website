import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';

interface Props {
  navigate: (path: string) => void;
}

export const PrivacyPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-black min-h-screen">
      {/* Hero */}
      <section className="hero-section bg-black text-white pt-24 pb-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <RevealMask immediate tilt={0.8} duration={0.55}>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#ff7700]">
              Data Governance
            </span>
          </RevealMask>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            <RevealMask immediate delay={0.08} tilt={1.2} duration={0.68}>
              Privacy Policy
            </RevealMask>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: MOTION_EASE }}
            className="text-xs sm:text-sm text-slate-300"
          >
            Effective Date: July 24, 2026 | Wal Group
          </motion.p>
        </div>
      </section>

      {/* Policy Content */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff7700] hover:text-[#ff9900] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 accent-icon" />
            <span>Back to Home</span>
          </button>

          <div className="glass-panel p-6 sm:p-10 space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">1. Introduction</h2>
              <p>At Wal Group, we prioritize protecting personal data and corporate operational records. This policy explains how we collect, store, and process data for clients, job applicants, and website visitors.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">2. Information We Collect</h2>
              <p><strong className="text-white">Personal Data:</strong> Names, business emails, phone numbers, corporate addresses.<br />
              <strong className="text-white">Applicant Data:</strong> Resumes, employment histories, certifications, salary expectations.<br />
              <strong className="text-white">Support Records:</strong> Support tickets, timecard exception records, and operational inquiries.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">3. How We Collect Information</h2>
              <p>We collect information directly submitted via contact forms, job applications, support ticket filings, and through automated web analytics cookies.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">4. How We Use Information</h2>
              <p>Information is used exclusively to deliver dispatch support, process payroll, facilitate driver recruitment, process job applications, and fulfill support tickets.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">5. Information Sharing</h2>
              <p>We do not sell personal data. Data is shared with client-authorized integrations (e.g. ADP, SmartRecruiters, QuickBooks) strictly for operational fulfillment.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">6. Data Security</h2>
              <p>We implement AES-256 encryption for data at rest and TLS 1.3 for data in transit, alongside strict role-based access control (RBAC) across all support shifts.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">7. Data Retention</h2>
              <p>Driver and candidate files are retained in compliance with Amazon requirements or applicable local labor statutory periods.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">8. Your Rights</h2>
              <p>You have the right to request access to your personal data, request correction of inaccuracies, or request deletion of job application data.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">9. Cookies and Tracking</h2>
              <p>Our site uses essential cookies to manage routing, form sessions, and security verification.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">10. Children's Privacy</h2>
              <p>Our website and services are intended exclusively for commercial entities and individuals aged 18 and older.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">11. International Data Transfers</h2>
              <p>Information processed by our teams in India adheres to strict EU-US Privacy Shield and GDPR-aligned data processor standards.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">12. Changes to Privacy Policy</h2>
              <p>Any updates to this policy will be published on this page with an updated effective date.</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white">13. Contact Information</h2>
              <p>For privacy and data governance inquiries, contact <a href="mailto:thewalgroupinfo@gmail.com" className="text-[#ff7700] underline font-medium">thewalgroupinfo@gmail.com</a> or write to: 55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru, Karnataka 560038, India.</p>
            </section>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
