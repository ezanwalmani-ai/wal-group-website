import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowDown, ArrowRight, Plus, Minus } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';

import afpHeroImg from '../assets/images/afp_dispatch_hero_1798223648391.jpg';
import afpCorridorImg from '../assets/images/afp_dispatch_corridor_1798223647416.jpg';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_AREAS = [
  {
    index: '01',
    title: 'Dispatch Planning & Coordination',
    summary:
      'Support daily transportation activities through organized dispatch preparation and coordination.',
    bullets: [
      'Review assigned transportation requirements.',
      'Coordinate dispatch schedules and driver assignments.',
      'Organize load and trip information.',
      'Communicate dispatch instructions to relevant teams.',
      'Track dispatch readiness and pending activities.',
      'Maintain dispatch-related operational records.',
    ],
  },
  {
    index: '02',
    title: 'Driver Communication & Coordination',
    summary:
      'Maintain consistent communication between drivers, dispatchers and operations management.',
    bullets: [
      'Coordinate driver communication throughout assigned trips.',
      'Share relevant dispatch and transportation updates.',
      'Follow up on driver availability and operational status.',
      'Coordinate schedule changes and updates.',
      'Escalate issues requiring management attention.',
      'Maintain records of important communications.',
    ],
  },
  {
    index: '03',
    title: 'Load & Shipment Monitoring',
    summary:
      'Support operational visibility by tracking assigned loads and transportation progress.',
    bullets: [
      'Monitor load status through available transportation systems.',
      'Track pickup and delivery progress.',
      'Follow up on delayed or pending transportation activities.',
      'Coordinate status updates with drivers and relevant teams.',
      'Maintain load-related information.',
      'Share operational updates with management.',
    ],
  },
  {
    index: '04',
    title: 'Route & Delivery Coordination',
    summary:
      'Help coordinate transportation activities when routes, schedules or delivery requirements change.',
    bullets: [
      'Monitor assigned route progress.',
      'Coordinate updates relating to route changes.',
      'Follow up on delays and delivery-related exceptions.',
      'Communicate changes to relevant stakeholders.',
      'Escalate operational disruptions.',
      'Maintain records of route and delivery updates.',
    ],
  },
  {
    index: '05',
    title: 'Exception & Breakdown Coordination',
    summary:
      'Support communication and coordination when unexpected operational issues arise.',
    bullets: [
      'Track reported transportation exceptions.',
      'Coordinate communication during breakdown situations.',
      'Follow up on delayed pickups and deliveries.',
      'Communicate operational disruptions to management.',
      'Coordinate updates with relevant service providers where authorized.',
      'Maintain exception and escalation records.',
    ],
  },
  {
    index: '06',
    title: 'End-of-Day Reporting & Operational Updates',
    summary:
      'Help management maintain visibility into completed transportation activities and outstanding operational issues.',
    bullets: [
      'Track completed and pending loads.',
      'Prepare dispatch activity summaries.',
      'Organize trip and delivery status information.',
      'Highlight delays and unresolved exceptions.',
      'Maintain operational documentation.',
      'Share agreed reports with management teams.',
    ],
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand Your Operation',
    description:
      'We understand your transportation model, fleet structure, dispatch requirements, driver coordination process and existing systems.',
  },
  {
    index: '02',
    title: 'Establish the Dispatch Workflow',
    description:
      'We define responsibilities, communication channels, reporting requirements and escalation procedures.',
  },
  {
    index: '03',
    title: 'Coordinate Daily Transportation Activities',
    description:
      'Our assigned team supports agreed dispatch activities, driver communication, load monitoring and operational coordination.',
  },
  {
    index: '04',
    title: 'Monitor & Escalate',
    description:
      'We track transportation progress, follow up on exceptions and communicate issues requiring management attention.',
  },
  {
    index: '05',
    title: 'Report & Improve',
    description:
      'We maintain operational records, provide agreed dispatch updates and work with your management team to improve coordination and workflow consistency.',
  },
];

const AUDIENCES = [
  {
    index: '01',
    title: 'AFP Owners',
    description:
      'Business owners looking for structured dispatch coordination and operational support for their transportation business.',
  },
  {
    index: '02',
    title: 'Transportation & Dispatch Managers',
    description:
      'Management teams requiring additional support with driver communication, load tracking and daily dispatch activities.',
  },
  {
    index: '03',
    title: 'Growing AFP Fleets',
    description:
      'Transportation businesses managing increasing dispatch volumes, driver coordination and operational responsibilities.',
  },
  {
    index: '04',
    title: 'Multi-Location Transportation Operations',
    description:
      'Businesses seeking consistent dispatch communication, operational visibility and reporting across different locations.',
  },
];

const PLATFORMS = [
  'Amazon Relay',
  'Relevant Fleet Management Systems',
  'GPS & Tracking Platforms',
  'Microsoft Excel',
  'Communication & Reporting Tools',
];

const WHY_REASONS = [
  {
    title: '5+ Years of Operational Experience',
    description: 'Experience supporting logistics and business operations.',
  },
  {
    title: '50+ Professionals',
    description: 'A broader team supporting different business functions.',
  },
  {
    title: 'Operational Availability',
    description:
      'Support models designed around agreed business schedules and operational requirements.',
  },
  {
    title: 'Structured Dispatch Processes',
    description: 'Clear coordination, communication and escalation workflows.',
  },
  {
    title: 'Flexible Engagement',
    description: 'Support aligned with your fleet size and transportation requirements.',
  },
  {
    title: 'Connected Capabilities',
    description:
      'Access to complementary recruitment, accounting, payroll, procurement and administrative support.',
  },
];

export const AfpDispatchPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();

  const [activeArea, setActiveArea] = useState<number>(0);

  const heroRef = useRef<HTMLElement>(null);
  const corridorPhotoRef = useRef<HTMLDivElement>(null);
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
    target: corridorPhotoRef,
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
            src={afpHeroImg}
            alt="Three matte charcoal semi-tractor trucks parked outside a freight terminal at dusk"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-56"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/92 via-[#000000]/74 to-[#000000]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/24 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-5xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">AFP Dispatch Support Services</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                Keeping Your Fleet Moving.
              </RevealMask>
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">Keeping Your Operations Connected.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Managing an Amazon Freight Partner (AFP) operation requires continuous coordination
                between drivers, transportation schedules, loads, routes and operational teams.
                Every movement needs visibility, timely communication and consistent follow-up.
              </p>
              <p className="text-slate-300 leading-relaxed">
                WAL GROUPS provides dispatch and transportation operations support to help AFP
                businesses coordinate daily activities, monitor operational progress and manage the
                administrative work behind their transportation operations.
              </p>
              <p className="text-slate-300 leading-relaxed">
                From dispatch coordination to shipment updates and operational reporting, we help
                keep the moving parts of your business connected.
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
                <span>Explore AFP Dispatch Support</span>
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
            Amazon Relay · Transportation Dispatch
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
                      Every Successful Transportation Operation Depends on
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Coordination.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={corridorPhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[500px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={afpCorridorImg}
                  alt="Semi-truck with white freight trailer moving along twilight highway"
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
                AFP operations require more than assigning drivers and moving freight. They involve
                coordinating transportation schedules, tracking loads, communicating with drivers,
                responding to operational changes and keeping management informed.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  When communication is fragmented or operational information is delayed, it becomes
                  harder to maintain visibility, respond to exceptions and keep daily transportation
                  activities organized.
                </p>
                <p className="text-slate-200">
                  Our approach is to establish structured dispatch workflows, consistent
                  communication and dependable operational coordination.
                </p>
                <p className="text-slate-300">
                  WAL GROUPS supports AFP management teams with the day-to-day coordination
                  required to keep transportation activities moving efficiently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 03 — WHAT WE SUPPORT (Interactive Expandable Editorial Index) */}
      <ScrollSheet className="z-[2] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="what-we-support" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-4xl">
            <p className="uppercase text-[#ff7700]">What We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Transportation Operations.
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Coordinated From Start to Finish.</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <div className="border-t border-white/10">
            {SUPPORT_AREAS.map((area, idx) => {
              const isOpen = activeArea === idx;
              return (
                <div key={area.index} className="relative border-b border-white/10">
                  {isOpen && (
                    <motion.div
                      layoutId="afpDispActiveBar"
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                      className="absolute top-[-1px] left-0 right-0 h-[1px] bg-[#ff7700] pointer-events-none"
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveArea(isOpen ? -1 : idx)}
                    className="w-full py-7 sm:py-8 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700]"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-12 min-w-0">
                      <span
                        className={`font-mono text-[10px] tracking-[0.26em] tabular-nums shrink-0 transition-colors ${
                          isOpen ? 'text-[#ff7700]' : 'text-slate-500'
                        }`}
                      >
                        {area.index}
                      </span>
                      <span
                        className={`font-sans text-xl sm:text-2xl lg:text-[26px] font-light tracking-[-0.02em] leading-snug transition-colors ${
                          isOpen ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {area.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 transition-colors ${
                        isOpen ? 'text-[#ff7700]' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${area.index}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="pb-9 pl-11 sm:pl-[74px] pr-2 sm:pr-8 space-y-6"
                      >
                        <p className="text-slate-200 max-w-2xl leading-relaxed">{area.summary}</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 pt-4 border-t border-white/10 max-w-4xl">
                          {area.bullets.map((bullet, bIdx) => (
                            <li
                              key={bullet}
                              className="flex items-baseline gap-3 text-sm text-slate-300 leading-relaxed"
                            >
                              <span className="font-mono text-[10px] text-[#ff7700] tabular-nums shrink-0">
                                0{bIdx + 1}
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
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
                    Structured Dispatch Support.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">
                      Built Around Your Transportation Operations.
                    </span>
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
                  Dispatch Operations for
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Growing AFP Businesses.</span>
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
                    Modern Transportation Operations.
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-5 pb-1">
              <p className="text-slate-400">
                We support transportation workflows using the systems available within your
                operation, based on client requirements, authorized access and agreed
                responsibilities.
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
            Our objective is to make dispatch coordination, load monitoring and operational
            reporting more organized and consistent.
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
                    Reliable People. Connected Operations.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Consistent Dispatch Support.</span>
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
          <p className="uppercase text-[#ff7700]">
            Tell Us About Your Transportation Requirements.
          </p>
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Keep Your Transportation
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Operations Moving.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-slate-200">
              Whether you need assistance with daily dispatch coordination, driver communication,
              load monitoring or operational reporting, WAL GROUPS can help establish a more
              structured transportation support model.
            </p>
            <p className="text-slate-400">
              Let&apos;s discuss your AFP operations and the right support for your fleet.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Explore AFP Dispatch Support</span>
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
