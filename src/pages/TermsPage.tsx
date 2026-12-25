import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { LineSyncGroup, LineSyncColumn } from '../components/LineSyncGrid';

interface Props {
  navigate: (path: string) => void;
}

const TERMS_SECTIONS = [
  {
    num: '01',
    title: 'Introduction and Acceptance',
    body: 'Welcome to Wal Group. By accessing our website or engaging our backend operations, outsourcing, dispatch, accounting, or digital marketing services, you enter into a binding legal agreement with Wal Group. If you do not accept these terms, you must refrain from using our services.',
  },
  {
    num: '02',
    title: 'Definitions',
    body: '"Company", "We", "Us" refers to Wal Group. "Client", "You" refers to the business, Amazon DSP, Amazon Freight Partner, or individual entering into service agreements with us. "Services" refers to dispatch support, accounting & payroll, recruitment, BPO, website design, or digital marketing provided by Wal Group.',
  },
  {
    num: '03',
    title: 'Services Description',
    body: 'Wal Group provides specialized operational and outsourcing support to Amazon DSPs, Amazon Freight Partners, and corporate entities. Detailed scope, deliverables, service level agreements (SLAs), and fees are governed by individual Master Service Agreements (MSAs) or Statement of Work (SOW) contracts.',
  },
  {
    num: '04',
    title: 'User Obligations',
    body: 'Clients are required to provide accurate operational data, software authorization keys (where appropriate for Netradyne, Cortex, Relay, or SmartRecruiters), and maintain compliance with local labor and logistics laws.',
  },
  {
    num: '05',
    title: 'Intellectual Property Rights',
    body: 'All proprietary workflows, operational scripts, software templates, and website designs developed by Wal Group remain our intellectual property until full contractual settlement.',
  },
  {
    num: '06',
    title: 'Payment Terms',
    body: 'Service fees are billed on weekly or monthly schedules as outlined in your SOW. Payment terms are strictly net-15 unless otherwise agreed upon in writing.',
  },
  {
    num: '07',
    title: 'Confidentiality',
    body: 'Both parties agree to protect all non-public proprietary information, driver records, financial ledgers, and Amazon scorecard metrics with strict confidentiality standards.',
  },
  {
    num: '08',
    title: 'Limitation of Liability',
    body: 'Wal Group shall not be held liable for indirect, incidental, or consequential damages arising from driver roadside incidents, third-party platform downtime (e.g. Amazon portal outages), or carrier contract terminations beyond our direct operational control.',
  },
  {
    num: '09',
    title: 'Indemnification',
    body: 'The client agrees to defend and indemnify Wal Group against third-party claims resulting from client breach of regulatory mandates or safety guidelines.',
  },
  {
    num: '10',
    title: 'Termination',
    body: 'Either party may terminate standard operational engagements with 30 days written notice unless specific gig project terms state otherwise.',
  },
  {
    num: '11',
    title: 'Governing Law',
    body: 'These terms are governed by the laws of Karnataka, India, with exclusive jurisdiction in Bengaluru courts for legal proceedings.',
  },
  {
    num: '12',
    title: 'Changes to Terms',
    body: 'We reserve the right to modify these terms. Continued use of our platform constitutes acceptance of updated terms.',
  },
];

export const TermsPage: React.FC<Props> = ({ navigate }) => {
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
                LEGAL AGREEMENTS
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Terms &amp; <span className="text-[#ff7700]">Conditions.</span>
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

      {/* 2. OPEN EDITORIAL TERMS LIST */}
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
            {TERMS_SECTIONS.map((sec) => (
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
                For legal and contractual inquiries, contact{' '}
                <a
                  href="mailto:thewalgroupinfo@gmail.com"
                  className="text-[#ff7700] underline font-medium"
                >
                  thewalgroupinfo@gmail.com
                </a>{' '}
                or write to our Corporate Headquarters: 55, 100 Feet Road, HAL 2nd Stage, Indiranagar
                12th Main, Bengaluru, Karnataka 560038, India.
              </p>
            </div>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
