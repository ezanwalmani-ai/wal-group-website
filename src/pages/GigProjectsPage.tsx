import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';

interface Props {
  navigate: (path: string) => void;
}

const GIG_PROJECTS = [
  {
    num: '01',
    title: 'Fountain to SmartRecruiters Migration',
    timeline: '4-Week Rollout',
    summary:
      'Complete migration of your recruitment ecosystem from Fountain to SmartRecruiters with zero candidate data loss and minimal hiring disruption.',
    benefit: '$50K+ annual platform cost reduction',
    steps: [
      { label: 'Week 1', detail: 'Data audit & field mapping' },
      { label: 'Week 2', detail: 'SmartRecruiters setup' },
      { label: 'Week 3', detail: 'Phased migration & training' },
      { label: 'Week 4', detail: 'Go-live & validation' },
    ],
  },
  {
    num: '02',
    title: 'Amazon DSP Audit Readiness Check',
    timeline: '2-Week Audit',
    summary:
      'Comprehensive compliance scan across driver licenses, medical cards, drug testing records, insurance certificates, and vehicle logs.',
    benefit: 'Walk into any Amazon audit fully prepared',
    steps: [
      { label: 'Drivers', detail: 'DL expirations, medical cards, drug tests & MVR status' },
      { label: 'Fleet', detail: 'Insurance per van, registrations & maintenance logs' },
    ],
  },
  {
    num: '03',
    title: 'AI Voicebot for Timecard Reconciliation',
    timeline: '3-Week Deployment',
    summary:
      'Automated voicebot that catches missing punches, calls drivers in English or Spanish, guides corrections, and updates payroll records.',
    benefit: '100% timecard accuracy before payroll close',
    steps: [
      { label: '01 Detect', detail: 'Flag missing punch exceptions' },
      { label: '02 Call', detail: 'Reach drivers automatically' },
      { label: '03 Guide', detail: 'Capture verified fix' },
      { label: '04 Confirm', detail: 'Update payroll system' },
    ],
  },
];

export const GigProjectsPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      {/* 1. EDITORIAL HERO */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-8 space-y-5">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                FIXED SCOPE · NO LONG-TERM LOCK-IN
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Gig Projects for DSPs &amp;
              </RevealMask>{' '}
              <RevealMask immediate delay={0.2} duration={0.72}>
                <span className="text-[#ff7700]">Trucking Teams.</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Targeted execution for specific operational bottlenecks. Fixed timeline, fixed price,
              immediate impact.
            </motion.p>
          </LineSyncColumn>

          <LineSyncColumn role="glide" intensity={0.65} className="lg:col-span-4 lg:text-right">
            <motion.button
              type="button"
              onClick={openBookDemo}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Schedule a Meeting</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. PROJECT BREAKDOWNS (OPEN EDITORIAL BANDS) */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto divide-y divide-white/10">
          {GIG_PROJECTS.map((project, pIdx) => (
            <div
              key={project.num}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${
                pIdx === 0 ? 'pb-14 sm:pb-16' : 'py-14 sm:py-16'
              }`}
            >
              {/* Left Narrative */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#ff7700] tabular-nums">Project {project.num}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-400">{project.timeline}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  <BaselineRow>
                    <BaselineSegment index={0} total={2}>
                      {project.title.split(' ').slice(0, 2).join(' ')}
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      {project.title.split(' ').slice(2).join(' ')}
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-emerald-400 pt-1">
                  Outcome: {project.benefit}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={openBookDemo}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer group"
                  >
                    <span>Discuss this project</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Right Differential-Speed Step Lanes */}
              <div className="lg:col-span-7">
                <LineSyncGroup
                  className={`grid grid-cols-1 gap-6 ${
                    project.steps.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {project.steps.map((step, sIdx) => (
                    <LineSyncItem
                      key={step.label}
                      lane={sIdx}
                      className="pt-5 border-t border-white/15 space-y-2"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-[#ff7700]">
                        {step.label}
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{step.detail}</p>
                    </LineSyncItem>
                  ))}
                </LineSyncGroup>
              </div>
            </div>
          ))}
        </div>
      </ScrollSheet>

      {/* 3. CLEAN FINAL CTA */}
      <ScrollSheet
        className="z-[2] bg-[#000000] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-center space-y-6"
        scaleInner={false}
      >
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
          <BaselineRow>
            <BaselineSegment index={0} total={3}>Have a custom</BaselineSegment>{' '}
            <BaselineSegment index={1} total={3}>fixed-scope</BaselineSegment>{' '}
            <BaselineSegment index={2} total={3}>project?</BaselineSegment>
          </BaselineRow>
        </h2>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
          Tell us the bottleneck and timeline — we will scope it cleanly with upfront pricing.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            onClick={openBookDemo}
            className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Schedule a Meeting</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            onClick={() => navigate('/contact')}
            className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
          >
            Contact Us
          </motion.button>
        </div>
      </ScrollSheet>
    </div>
  );
};
