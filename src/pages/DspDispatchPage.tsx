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

import dspHeroFleetImg from '../assets/images/dsp_hero_fleet_1798222709930.jpg';
import dspOpsDeskImg from '../assets/images/dsp_ops_desk_1798222708076.jpg';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_STAGES = [
  {
    index: '01',
    shortLabel: 'Pre-Dispatch',
    title: 'Pre-Dispatch Coordination',
    description:
      'Support daily dispatch preparation, driver coordination, readiness checks and communication before routes begin.',
  },
  {
    index: '02',
    shortLabel: 'Driver Support',
    title: 'Driver Communication & Support',
    description:
      'Coordinate with drivers, relay operational updates, assist with routine queries and escalate issues to the appropriate management contact.',
  },
  {
    index: '03',
    shortLabel: 'Route Monitoring',
    title: 'Route Monitoring',
    description:
      'Monitor route progress, maintain operational visibility and communicate delivery-related exceptions.',
  },
  {
    index: '04',
    shortLabel: 'Exceptions',
    title: 'Delivery Exception Coordination',
    description:
      'Help track reported delivery issues, failed delivery attempts, route disruptions and other operational exceptions, following your established procedures.',
  },
  {
    index: '05',
    shortLabel: 'Live Comms',
    title: 'Real-Time Operational Communication',
    description:
      'Maintain communication between drivers, dispatch teams and management to keep everyone informed throughout the operating day.',
  },
  {
    index: '06',
    shortLabel: 'End of Day',
    title: 'End-of-Day Coordination',
    description:
      'Support route completion tracking, outstanding issue reporting, operational updates and end-of-day documentation.',
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand Your Operation',
    description:
      'We learn about your fleet size, dispatch structure, operating hours, communication requirements and existing workflows.',
  },
  {
    index: '02',
    title: 'Establish the Workflow',
    description:
      'We define responsibilities, escalation procedures, reporting requirements and communication channels.',
  },
  {
    index: '03',
    title: 'Team Allocation & Onboarding',
    description:
      'We assign the appropriate support resources and familiarize the team with your operating procedures and approved systems.',
  },
  {
    index: '04',
    title: 'Daily Dispatch Support',
    description:
      'Our team carries out assigned dispatch and coordination responsibilities according to your operating schedule.',
  },
  {
    index: '05',
    title: 'Review & Improve',
    description:
      'We review communication, recurring operational issues and workflow performance to identify opportunities for improvement.',
  },
];

const AUDIENCES = [
  {
    index: '01',
    title: 'DSP Owners',
    description:
      'Business owners looking for dependable operational assistance without managing every dispatch responsibility themselves.',
  },
  {
    index: '02',
    title: 'DSP Operations Managers',
    description:
      'Management teams seeking additional support with daily coordination and operational communication.',
  },
  {
    index: '03',
    title: 'Growing Delivery Fleets',
    description:
      'DSP businesses expanding their operations and requiring additional administrative and dispatch capacity.',
  },
  {
    index: '04',
    title: 'Multi-Location Operations',
    description:
      'Businesses that need structured communication and coordination across multiple operating locations.',
  },
];

const PLATFORMS = [
  'Amazon Relay',
  'Amazon Cortex',
  'Netradyne',
  'Fleet Management Systems',
  'Communication & Reporting Tools',
];

const WHY_REASONS = [
  {
    title: 'Experienced Operations',
    description: 'More than five years of business operations experience.',
  },
  {
    title: 'Dedicated People',
    description: 'A team of 50+ professionals.',
  },
  {
    title: 'Flexible Support',
    description: 'Operational support structured around client requirements.',
  },
  {
    title: 'Extended Availability',
    description: '24/7/365 operational support capabilities.',
  },
  {
    title: 'Connected Services',
    description:
      'Access to complementary administrative, recruitment, payroll and compliance support capabilities.',
  },
];

export const DspDispatchPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();

  const [activeStage, setActiveStage] = useState<number>(0);

  const heroRef = useRef<HTMLElement>(null);
  const perspectivePhotoRef = useRef<HTMLDivElement>(null);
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
    target: perspectivePhotoRef,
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
            src={dspHeroFleetImg}
            alt="Row of delivery vans parked outside a modern concrete logistics depot at dawn"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-58"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/92 via-[#000000]/72 to-[#000000]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/24 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-5xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">DSP Dispatch Support Services</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                Your Fleet Moves.
              </RevealMask>
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">We Keep Operations Running.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Running an Amazon Delivery Service Partner business involves more than getting
                drivers on the road. It requires consistent coordination, real-time communication,
                route monitoring and dependable operational support.
              </p>
              <p className="text-slate-300 leading-relaxed">
                WAL GROUPS provides dedicated DSP dispatch support to help delivery businesses
                manage daily operations, coordinate drivers and maintain visibility across their
                fleet.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We work behind the scenes so DSP owners and managers can focus on performance,
                people and business growth.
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
                <span>Explore DSP Dispatch Support</span>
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
            24/7/365 Operational Coverage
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
                      Every Successful Delivery Starts With
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Strong Operations.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={perspectivePhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[500px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={dspOpsDeskImg}
                  alt="Operations coordinator reviewing fleet schedule at dawn"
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
                A DSP operation depends on multiple moving parts working together.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  Driver readiness, route coordination, dispatch communication, delivery progress,
                  operational exceptions and end-of-day reporting all contribute to the daily
                  performance of a fleet.
                </p>
                <p className="text-slate-300">
                  Managing these responsibilities requires time, attention and a structured
                  operating process.
                </p>
                <p className="text-slate-200">
                  Our approach is to provide reliable operational support that works alongside your
                  existing management team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 03 — WHAT WE SUPPORT (Interactive Operating-Day Hairline Grid) */}
      <ScrollSheet className="z-[2] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="what-we-support" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-3xl">
            <p className="uppercase text-[#ff7700]">What We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Dispatch Operations.
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Coordinated From Start to Finish.</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          {/* Interactive Operating-Day Scrubber Bar */}
          <div
            role="tablist"
            aria-label="Dispatch day stages"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 pb-0.5"
          >
            {SUPPORT_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStage(idx)}
                  className={`relative pb-3.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    isSelected ? 'text-[#ff7700]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="tabular-nums">{stage.index}</span>
                  <span>{stage.shortLabel}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="dspStageUnderline"
                      transition={{ duration: 0.3, ease: MOTION_EASE }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#ff7700]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {SUPPORT_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <LineSyncItem
                  key={stage.index}
                  lane={idx % 3}
                  row={Math.floor(idx / 3)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`relative w-full h-full pt-6 border-t text-left flex flex-col gap-3.5 cursor-pointer transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] ${
                      isActive ? 'border-[#ff7700]' : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] tracking-[0.28em] tabular-nums transition-colors ${
                        isActive ? 'text-[#ff7700]' : 'text-slate-500'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-[-0.01em] leading-snug">
                      {stage.title}
                    </h3>
                    <p
                      className={`leading-relaxed transition-colors ${
                        isActive ? 'text-slate-200' : 'text-slate-400'
                      }`}
                    >
                      {stage.description}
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
                    A Dedicated Support Process
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Built Around Your DSP.</span>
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
                  Built Around the Needs of
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">DSP Operators.</span>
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

      {/* 06 — OUR OPERATING ENVIRONMENT */}
      <ScrollSheet className="z-[5] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="uppercase text-[#ff7700]">Our Operating Environment</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Familiar With the Tools Behind
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    Modern Fleet Operations.
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-5 pb-1">
              <p className="text-slate-400">
                We work with relevant technology and operational environments, including:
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

          <p className="text-slate-400 max-w-2xl">
            Specific platform access and responsibilities depend on client authorization and the
            agreed scope of work.
          </p>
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
                    More Than Dispatch Assistance.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">An Operational Support Partner.</span>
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
                  <h3 className="sm:col-span-4 text-base sm:text-lg font-medium text-white">
                    {reason.title}
                  </h3>
                  <p className="sm:col-span-7 text-slate-400 leading-relaxed">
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
          <p className="uppercase text-[#ff7700]">Tell Us About Your Operation.</p>
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Let&apos;s Talk About
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Your Fleet.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-slate-300 max-w-2xl mx-auto">
            Whether you operate a single DSP location or manage a growing delivery operation,
            let&apos;s discuss how WAL GROUPS can support your dispatch requirements.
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
              <span>Explore DSP Dispatch Support</span>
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
