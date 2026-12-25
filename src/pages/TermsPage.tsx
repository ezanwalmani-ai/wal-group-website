import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';

interface Props {
  navigate: (path: string) => void;
}

export const TermsPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-black min-h-screen">
      {/* Hero */}
      <section className="hero-section bg-black text-white pt-24 pb-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <RevealMask immediate tilt={0.8} duration={0.55}>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#ff7700]">
              Legal Agreements
            </span>
          </RevealMask>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            <RevealMask immediate delay={0.08} tilt={1.2} duration={0.68}>
              Terms &amp; Conditions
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

      {/* Terms Content */}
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
              <h2 className="text-base font-bold text-white">1. Introduction and Acceptance</h2>
              <p>Welcome to Wal Group. By accessing our website or engaging our backend operations, outsourcing, dispatch, accounting, or digital marketing services, you enter into a binding legal agreement with Wal Group. If you do not accept these terms, you must refrain from using our services.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">2. Definitions</h2>
              <p><strong className="text-white">"Company", "We", "Us"</strong> refers to Wal Group.<br />
              <strong className="text-white">"Client", "You"</strong> refers to the business, Amazon DSP, Amazon Freight Partner, or individual entering into service agreements with us.<br />
              <strong className="text-white">"Services"</strong> refers to dispatch support, accounting &amp; payroll, recruitment, BPO, website design, or digital marketing provided by Wal Group.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">3. Services Description</h2>
              <p>Wal Group provides specialized operational and outsourcing support to Amazon DSPs, Amazon Freight Partners, and corporate entities. Detailed scope, deliverables, service level agreements (SLAs), and fees are governed by individual Master Service Agreements (MSAs) or Statement of Work (SOW) contracts.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">4. User Obligations</h2>
              <p>Clients are required to provide accurate operational data, software authorization keys (where appropriate for Netradyne, Cortex, Relay, or SmartRecruiters), and maintain compliance with local labor and logistics laws.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">5. Intellectual Property Rights</h2>
              <p>All proprietary workflows, operational scripts, software templates, and website designs developed by Wal Group remain our intellectual property until full contractual settlement.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">6. Payment Terms</h2>
              <p>Service fees are billed on weekly or monthly schedules as outlined in your SOW. Payment terms are strictly net-15 unless otherwise agreed upon in writing.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">7. Confidentiality</h2>
              <p>Both parties agree to protect all non-public proprietary information, driver records, financial ledgers, and Amazon scorecard metrics with strict confidentiality standards.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">8. Limitation of Liability</h2>
              <p>Wal Group shall not be held liable for indirect, incidental, or consequential damages arising from driver roadside incidents, third-party platform downtime (e.g. Amazon portal outages), or carrier contract terminations beyond our direct operational control.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">9. Indemnification</h2>
              <p>The client agrees to defend and indemnify Wal Group against third-party claims resulting from client breach of regulatory mandates or safety guidelines.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">10. Termination</h2>
              <p>Either party may terminate standard operational engagements with 30 days written notice unless specific gig project terms state otherwise.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">11. Governing Law</h2>
              <p>These terms are governed by the laws of Karnataka, India, with exclusive jurisdiction in Bengaluru courts for legal proceedings.</p>
            </section>

            <section className="space-y-2 border-b border-white/10 pb-5">
              <h2 className="text-base font-bold text-white">12. Changes to Terms</h2>
              <p>We reserve the right to modify these terms. Continued use of our platform constitutes acceptance of updated terms.</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-white">13. Contact Information</h2>
              <p>For legal and contractual inquiries, contact <a href="mailto:thewalgroupinfo@gmail.com" className="text-[#ff7700] underline font-medium">thewalgroupinfo@gmail.com</a> or write to our Corporate Headquarters: 55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru, Karnataka 560038, India.</p>
            </section>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
