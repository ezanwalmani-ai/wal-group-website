import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';

import dspAccountingHeroImg from '../assets/images/dsp_accounting_hero_1798223065771.jpg';
import dspAccountingStudioImg from '../assets/images/dsp_accounting_studio_1798223065925.jpg';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_AREAS = [
  {
    index: '01',
    shortLabel: 'Payroll',
    title: 'Payroll Administration Support',
    description:
      'Support payroll preparation through employee information management, hours and timesheet coordination, payroll data organization and processing assistance.',
  },
  {
    index: '02',
    shortLabel: 'Timecards',
    title: 'Timecard & Attendance Coordination',
    description:
      'Assist with collecting, reviewing and organizing attendance records, working hours, missing punches and timesheet discrepancies for management review.',
  },
  {
    index: '03',
    shortLabel: 'Payables',
    title: 'Accounts Payable Support',
    description:
      'Coordinate vendor invoices, organize payment records, track outstanding bills and maintain supporting documentation.',
  },
  {
    index: '04',
    shortLabel: 'Receivables',
    title: 'Accounts Receivable Administration',
    description:
      'Support invoice preparation, payment tracking, outstanding balance records and customer account documentation.',
  },
  {
    index: '05',
    shortLabel: 'Expenses',
    title: 'Expense & Financial Record Management',
    description:
      'Organize operational expenses, maintain transaction records, categorize supporting documents and assist with expense reporting.',
  },
  {
    index: '06',
    shortLabel: 'Reporting',
    title: 'Financial Reporting Support',
    description:
      'Prepare organized operational summaries, expense reports, payroll-related reports and other management information using client-provided records.',
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand Your Financial Workflow',
    description:
      'We understand your current payroll processes, accounting systems, reporting requirements and administrative responsibilities.',
  },
  {
    index: '02',
    title: 'Organize Your Records',
    description:
      'We establish a structured approach to handling invoices, employee information, expenses, timesheets and supporting documents.',
  },
  {
    index: '03',
    title: 'Coordinate & Process',
    description:
      'Our assigned team handles agreed administrative tasks and coordinates with the relevant people in your organization.',
  },
  {
    index: '04',
    title: 'Review & Reconcile Information',
    description:
      'We check records for missing information, inconsistencies and discrepancies, escalating items that require client approval or professional review.',
  },
  {
    index: '05',
    title: 'Report & Maintain',
    description:
      'We keep agreed records organized, provide reporting support and maintain consistent administrative workflows.',
  },
];

const AUDIENCES = [
  {
    index: '01',
    title: 'DSP Owners',
    description:
      'Business owners looking to reduce the administrative workload associated with payroll and financial records.',
  },
  {
    index: '02',
    title: 'DSP Operations Managers',
    description:
      'Management teams requiring organized timesheets, employee information and operational expense records.',
  },
  {
    index: '03',
    title: 'Growing DSP Businesses',
    description:
      'Companies managing expanding workforces, recurring payroll activities and increasing administrative requirements.',
  },
  {
    index: '04',
    title: 'Multi-Location DSP Operations',
    description:
      'Businesses seeking consistent financial administration and documentation across multiple operating locations.',
  },
];

const PLATFORMS = [
  'QuickBooks',
  'ADP',
  'Paycom',
  'Microsoft Excel',
  'Payroll & Reporting Systems',
];

const WHY_REASONS = [
  {
    title: '5+ Years of Operational Experience',
    description: 'Experience supporting business operations and administrative workflows.',
  },
  {
    title: '50+ Professionals',
    description: 'A broader team supporting different business functions.',
  },
  {
    title: 'Structured Processes',
    description: 'Clear responsibilities, documentation and reporting workflows.',
  },
  {
    title: 'Flexible Engagement',
    description: 'Support structured around your business requirements.',
  },
  {
    title: 'Connected Capabilities',
    description:
      'Access to complementary dispatch, recruitment, procurement and business administration support.',
  },
];

export const DspAccountingPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();

  const [activeArea, setActiveArea] = useState<number>(0);

  const heroRef = useRef<HTMLElement>(null);
  const studioPhotoRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28, mass: 0.35 });
  const heroBgY = useTransform(smoothHeroScroll, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(smoothHeroScroll, [0, 1], [1.02, 1.1]);
  const heroTextY = useTransform(smoothHeroScroll, [0, 1], ['0%', '-10%']);
  const heroTextOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.35]);

  const { scrollYProgress: photoScroll } = useScroll({
    target: studioPhotoRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(photoScroll, [0, 1], ['-4%', '5%']);

  const { scrollYProgress: processScroll } = useScroll({
    target: processRef,
    offset: ['start 75%', 'end 55%'],
  });
  const processRailScale = useSpring(processScroll, { stiffness: 140, damping: 28, mass: 0.3 });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="font-sans bg-[#000000] text-slate-100">
      {/* 01 — HERO */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[90vh] flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 will-change-transform bg-[#0a0b0e]"
        >
          <img
            src={dspAccountingHeroImg}
            alt="Minimalist executive financial operations office at twilight"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-56"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/92 via-[#000000]/74 to-[#000000]/42" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/24 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-5xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">DSP Accounting &amp; Payroll Services</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                Behind Every Well-Run DSP Is
              </RevealMask>
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">Organized Financial Operations.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Managing an Amazon Delivery Service Partner business involves more than delivering
                packages. Payroll coordination, employee records, expense tracking, invoice
                processing and financial administration all require consistent attention.
              </p>
              <p className="text-slate-300 leading-relaxed">
                WAL GROUPS provides accounting and payroll operational support to help DSP
                businesses maintain organized financial processes, manage administrative workloads
                and keep important records up to date.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We handle the operational details behind the numbers, allowing DSP owners and
                management teams to focus on running their business.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: MOTION_EASE }}
              className="pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection('what-we-support')}
                className="btn-glass group bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Accounting &amp; Payroll Support</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={() => scrollToSection('our-perspective')}
            className="group inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] rounded-sm py-1"
            aria-label="Scroll to Our Perspective"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] whitespace-nowrap">
              Scroll
            </span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center text-[#ff7700]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>

          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
            QuickBooks · ADP · Paycom
          </span>
        </div>
      </section>

      {/* 02 — OUR PERSPECTIVE (Sticky Editorial Split) */}
      <ScrollSheet className="z-[1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="our-perspective" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <p className="uppercase text-[#ff7700]">Our Perspective</p>
                <h2 className="text-white" style={{ textWrap: 'balance' }}>
                  <BaselineRow>
                    <BaselineSegment index={0} total={2}>
                      Financial Administration
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Requires Consistency.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={studioPhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[500px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={dspAccountingStudioImg}
                  alt="Calm financial administration desk with warm architectural task lamp"
                  style={prefersReduced ? undefined : { y: photoY, scale: 1.08 }}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-12 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: MOTION_EASE }}
                className="text-xl sm:text-2xl font-light text-white leading-[1.45] tracking-[-0.015em] max-w-2xl"
              >
                DSP businesses manage a workforce, vehicle-related expenses, operational costs and
                recurring payroll responsibilities.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  When financial administration becomes fragmented, important information can be
                  delayed, records can become difficult to manage and management teams spend
                  valuable time handling routine tasks.
                </p>
                <p className="text-slate-200">
                  Our approach is to establish organized workflows, maintain accurate documentation
                  and provide dependable administrative support around your existing financial
                  processes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 03 — WHAT WE SUPPORT (Interactive Financial-Cycle Ledger) */}
      <ScrollSheet className="z-[2] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="what-we-support" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-3xl">
            <p className="uppercase text-[#ff7700]">What We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Financial Operations.
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Organized From Start to Finish.</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Financial operations areas"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 pb-0.5"
          >
            {SUPPORT_AREAS.map((area, idx) => {
              const isSelected = activeArea === idx;
              return (
                <button
                  key={area.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveArea(idx)}
                  className={`relative pb-3.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    isSelected ? 'text-[#ff7700]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="tabular-nums">{area.index}</span>
                  <span>{area.shortLabel}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="dspAccStageUnderline"
                      transition={{ duration: 0.3, ease: MOTION_EASE }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#ff7700]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {SUPPORT_AREAS.map((area, idx) => {
              const isActive = activeArea === idx;
              return (
                <LineSyncItem
                  key={area.index}
                  lane={idx % 3}
                  row={Math.floor(idx / 3)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveArea(idx)}
                    onMouseEnter={() => setActiveArea(idx)}
                    className={`relative w-full h-full pt-6 border-t text-left flex flex-col gap-3.5 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] ${
                      isActive ? 'border-[#ff7700]' : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] tracking-[0.28em] tabular-nums transition-colors ${
                        isActive ? 'text-[#ff7700]' : 'text-slate-500'
                      }`}
                    >
                      {area.index}
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-[-0.01em] leading-snug">
                      {area.title}
                    </h3>
                    <p
                      className={`leading-relaxed transition-colors ${
                        isActive ? 'text-slate-200' : 'text-slate-400'
                      }`}
                    >
                      {area.description}
                    </p>
                  </button>
                </LineSyncItem>
              );
            })}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 04 — HOW WAL GROUPS WORKS (Scroll-Scrubbed 5-Stage Process) */}
      <ScrollSheet className="z-[3] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <p className="uppercase text-[#ff7700]">How WAL GROUPS Works</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Structured Financial Support.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Built Around Your Business.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div ref={processRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
              <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-white/15" />
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? { scaleY: 1 } : { scaleY: processRailScale }}
                className="absolute left-0 top-2 bottom-2 w-px bg-[#ff7700] origin-top will-change-transform"
              />

              <div className="divide-y divide-white/10">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.04, ease: MOTION_EASE }}
                    className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-2 font-mono text-[10px] tracking-[0.28em] text-[#ff7700] tabular-nums">
                      {step.index}
                    </div>
                    <div className="sm:col-span-4 font-sans text-xl font-light text-white tracking-[-0.015em] leading-snug">
                      {step.title}
                    </div>
                    <p className="sm:col-span-6 text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 05 — WHO WE SUPPORT */}
      <ScrollSheet className="z-[4] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-2xl">
            <p className="uppercase text-[#ff7700]">Who We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Financial Operations for
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Growing DSP Businesses.</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {AUDIENCES.map((item, idx) => (
              <LineSyncItem
                key={item.index}
                lane={idx % 2}
                row={Math.floor(idx / 2)}
                className="pt-6 border-t border-white/10 hover:border-[#ff7700] transition-colors duration-300 space-y-3"
              >
                <span className="block font-mono text-[10px] tracking-[0.28em] text-[#ff7700] tabular-nums">
                  {item.index}
                </span>
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed max-w-lg">{item.description}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 06 — OUR TECHNOLOGY ECOSYSTEM */}
      <ScrollSheet className="z-[5] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="uppercase text-[#ff7700]">Our Technology Ecosystem</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Working With the Tools Behind
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    Business Administration.
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-5 pb-1">
              <p className="text-slate-400">
                We support workflows using relevant platforms based on client requirements, access
                permissions and agreed responsibilities.
              </p>
            </div>
          </div>

          <div className="border-y border-white/10 py-8 sm:py-10 flex flex-wrap items-center gap-y-5 gap-x-8 sm:gap-x-10">
            {PLATFORMS.map((platform, idx) => (
              <React.Fragment key={platform}>
                <span className="font-sans text-lg sm:text-2xl font-light text-white tracking-[-0.02em] whitespace-nowrap">
                  {platform}
                </span>
                {idx < PLATFORMS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-4 w-px bg-white/15"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* 07 — WHY WAL GROUPS? */}
      <ScrollSheet className="z-[6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="uppercase text-[#ff7700]">Why WAL GROUPS?</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Reliable People. Organized Processes.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Consistent Support.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {WHY_REASONS.map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: MOTION_EASE }}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-1 font-mono text-[10px] tracking-[0.24em] text-[#ff7700] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="sm:col-span-5 text-base sm:text-lg font-medium text-white">
                    {reason.title}
                  </h3>
                  <p className="sm:col-span-6 text-slate-400 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 08 — CLOSING CTA */}
      <ScrollSheet className="z-[7] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-7">
          <p className="uppercase text-[#ff7700]">Tell Us About Your Business.</p>
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Let&apos;s Organize Your
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Financial Operations.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-slate-300 max-w-2xl mx-auto">
            Whether you need payroll administration assistance, invoice management or ongoing
            accounting support, let&apos;s discuss the right operating model for your DSP.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Explore Accounting &amp; Payroll Support</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/20 transition-colors inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              <span>Contact Our Team</span>
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
