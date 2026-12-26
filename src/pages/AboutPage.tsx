import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, ArrowDown, Plus, Minus } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';

import aboutHeroImg from '../assets/images/about_hero_architecture_1798221791637.jpg';
import aboutStoryImg from '../assets/images/about_story_collaboration_1798221793526.jpg';
import aboutEcosystemImg from '../assets/images/about_ecosystem_global_1798221792336.jpg';

interface AboutPageProps {
  navigate: (path: string) => void;
}

const MISSION_ITEMS = [
  'Simplify complex business operations.',
  'Develop skilled teams and reliable operational capabilities.',
  'Improve efficiency through technology and automation.',
  'Build accountable, long-term client partnerships.',
  'Create scalable solutions that deliver measurable business value.',
];

const VALUES = [
  {
    index: '01',
    title: 'Relationships First',
    description:
      'We believe strong businesses are built on trust, transparency and meaningful relationships.',
  },
  {
    index: '02',
    title: 'Ownership & Accountability',
    description:
      'We take responsibility for the work entrusted to us and focus on delivering what we commit to.',
  },
  {
    index: '03',
    title: 'Practical Innovation',
    description:
      'We use technology, automation and better processes to solve real business challenges.',
  },
  {
    index: '04',
    title: 'People Matter',
    description:
      'Behind every successful operation are skilled people, committed teams and opportunities to grow.',
  },
  {
    index: '05',
    title: 'Operational Excellence',
    description:
      'Consistency, accuracy, communication and continuous improvement define how we work.',
  },
  {
    index: '06',
    title: 'Sustainable Growth',
    description:
      'We believe in building capabilities and partnerships that create lasting value, not just short-term results.',
  },
];

const CAPABILITIES = [
  {
    index: '01',
    title: 'Logistics & Transportation Operations',
    description:
      'Dispatch support, fleet coordination, transportation administration and operational assistance for trucking companies and Amazon DSP/AFP businesses.',
    linkLabel: 'Explore Dispatch Support',
    path: '/dsp-dispatch-support',
  },
  {
    index: '02',
    title: 'Workforce & Recruitment Solutions',
    description:
      'Recruitment support, candidate sourcing, onboarding coordination and workforce management solutions.',
    linkLabel: 'Explore HR & Recruitment',
    path: '/dsp-hr-recruitment',
  },
  {
    index: '03',
    title: 'Business Process & Administrative Support',
    description:
      'Back-office operations, payroll coordination, bookkeeping support, compliance administration and business process management.',
    linkLabel: 'Explore Accounting & Back-Office',
    path: '/dsp-accounting-payroll',
  },
  {
    index: '04',
    title: 'Procurement & Purchasing Operations',
    description:
      'Vendor coordination, sourcing support, purchasing administration and procurement process management.',
    linkLabel: 'Explore Procurement Support',
    path: '/services/procurement-operations-support',
  },
  {
    index: '05',
    title: 'Technology & Automation',
    description:
      'Digital solutions, workflow optimization, AI-powered voice automation and technology-enabled business processes.',
    linkLabel: 'Explore Web & Digital Solutions',
    path: '/website-design-development',
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand',
    description:
      'We learn about your business, operational challenges, objectives and requirements.',
  },
  {
    index: '02',
    title: 'Evaluate',
    description:
      'We assess the processes, resources, technology and capabilities needed to deliver the right solution.',
  },
  {
    index: '03',
    title: 'Build',
    description:
      'We establish the right team, workflows, systems and responsibilities around your business.',
  },
  {
    index: '04',
    title: 'Execute',
    description:
      'Our teams manage day-to-day responsibilities with a focus on accountability, consistency and performance.',
  },
  {
    index: '05',
    title: 'Improve',
    description:
      'We continuously evaluate processes, identify opportunities and improve operational efficiency.',
  },
];

interface AnimatedMetricProps {
  target?: number;
  suffix?: string;
  unit?: string;
  staticDisplay?: string;
  label: string;
}

const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
  target,
  suffix = '',
  unit,
  staticDisplay,
  label,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(target ?? 0);

  useEffect(() => {
    if (staticDisplay || target === undefined || prefersReduced || !isInView) {
      return;
    }

    const duration = 900;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayValue(0);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReduced, staticDisplay, target]);

  return (
    <div
      ref={ref}
      className="pt-6 border-t border-white/10 space-y-2.5 text-left"
    >
      <div className="font-sans font-light text-4xl sm:text-5xl text-white tracking-[-0.03em] leading-none tabular-nums">
        {staticDisplay ? (
          staticDisplay
        ) : (
          <>
            {displayValue}
            {suffix}
            {unit && (
              <span className="ml-2 text-lg sm:text-xl font-light text-slate-400 tracking-[-0.01em]">
                {unit}
              </span>
            )}
          </>
        )}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
        {label}
      </div>
    </div>
  );
};

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();

  const [activeCapability, setActiveCapability] = useState<number>(0);

  const heroRef = useRef<HTMLElement>(null);
  const storyPhotoRef = useRef<HTMLDivElement>(null);
  const ecosystemPhotoRef = useRef<HTMLDivElement>(null);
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

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyPhotoRef,
    offset: ['start end', 'end start'],
  });
  const storyImgY = useTransform(storyScroll, [0, 1], ['-4%', '5%']);

  const { scrollYProgress: ecoScroll } = useScroll({
    target: ecosystemPhotoRef,
    offset: ['start end', 'end start'],
  });
  const ecoImgY = useTransform(ecoScroll, [0, 1], ['-5%', '5%']);

  const { scrollYProgress: processScroll } = useScroll({
    target: processRef,
    offset: ['start 75%', 'end 55%'],
  });
  const processLineScale = useSpring(processScroll, { stiffness: 140, damping: 28, mass: 0.3 });

  const scrollToStory = () => {
    const el = document.getElementById('our-story');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* 01 — HERO */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[90vh] flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        {/* Full-bleed twilight architectural backdrop */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 will-change-transform bg-[#0a0b0e]"
        >
          <img
            src={aboutHeroImg}
            alt="WAL GROUPS modern architectural headquarters at twilight"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/92 via-[#000000]/72 to-[#000000]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/20 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-5xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">About WAL GROUPS</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                We Run the Backend.
              </RevealMask>
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">So You Can Run the Business.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                A business operations and technology solutions company helping organizations build
                stronger teams, streamline operations and scale with confidence.
              </p>
              <p className="text-slate-300 leading-relaxed">
                We bring together human expertise, operational excellence and technology to support
                businesses across logistics, transportation, staffing, procurement and business
                administration.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Our vision is to become a trusted operational partner for businesses worldwide —
                building capabilities, strengthening relationships and delivering meaningful results.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Minimal Scroll cue */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={scrollToStory}
            className="group inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] rounded-sm py-1"
            aria-label="Scroll to Our Story"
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
            United States · Canada · International
          </span>
        </div>
      </section>

      {/* 02 — OUR STORY (Asymmetric Sticky Editorial Split) */}
      <ScrollSheet className="z-[1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="our-story" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Heading + Editorial Vertical Portrait */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <p className="uppercase text-[#ff7700]">Our Story</p>
                <h2 className="text-white" style={{ textWrap: 'balance' }}>
                  <BaselineRow>
                    <BaselineSegment index={0} total={2}>
                      Built Around Businesses.
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Driven by Execution.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={storyPhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[520px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={aboutStoryImg}
                  alt="Operations leaders collaborating over workflow architecture"
                  style={prefersReduced ? undefined : { y: storyImgY, scale: 1.08 }}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  width={900}
                  height={1200}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </div>

            {/* Right Flowing Editorial Narrative */}
            <div className="lg:col-span-7 lg:pt-12 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: MOTION_EASE }}
                className="text-xl sm:text-2xl font-light text-white leading-[1.45] tracking-[-0.015em] max-w-2xl"
              >
                WAL GROUPS was built on a simple belief: businesses perform better when the right
                people, systems and processes work together.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  What started with supporting day-to-day business operations has evolved into a
                  broader business solutions ecosystem, supporting companies across the United
                  States, Canada and international markets.
                </p>
                <p className="text-slate-300">
                  From transportation and logistics to workforce management, procurement, technology
                  and administrative operations, we work behind the scenes to help businesses operate
                  efficiently and grow sustainably.
                </p>
                <p className="text-slate-300">
                  We understand that every business has different challenges. That&apos;s why we
                  focus on building practical solutions around the way our clients operate — not
                  forcing businesses into one-size-fits-all models.
                </p>
              </div>

              {/* Quiet Editorial Pull Quote */}
              <motion.blockquote
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: MOTION_EASE }}
                className="pt-10 border-t border-white/15 max-w-xl space-y-3"
              >
                <div className="font-sans font-light text-2xl sm:text-3xl text-[#ff7700] tracking-[-0.02em] leading-[1.25]">
                  &ldquo;We believe in relationships — business follows.&rdquo;
                </div>
              </motion.blockquote>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 03 — OUR VISION & OUR MISSION */}
      <ScrollSheet className="z-[2] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">
          {/* Vision Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="uppercase text-[#ff7700]">Our Vision</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Build Businesses
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    That Move Forward.
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 pb-1">
              <p className="text-slate-200">
                To become a globally trusted business solutions partner, creating meaningful value
                through operational capabilities, technology, skilled people and long-term
                commercial relationships.
              </p>
              <p className="text-slate-400">
                We aim to help businesses simplify complexity, improve performance and build the
                operational foundations needed for sustainable growth.
              </p>
            </div>
          </div>

          {/* Panoramic Architectural Divider Frame */}
          <div
            ref={ecosystemPhotoRef}
            className="relative overflow-hidden rounded-xl border border-white/10 aspect-[16/9] max-h-[540px] w-full bg-[#090c12]"
          >
            <motion.img
              src={aboutEcosystemImg}
              alt="Panoramic high-floor global operations boardroom at blue hour"
              style={prefersReduced ? undefined : { y: ecoImgY, scale: 1.09 }}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              width={1600}
              height={900}
              className="w-full h-full object-cover object-center will-change-transform"
            />
          </div>

          {/* Mission Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-4">
            <div className="lg:col-span-6 space-y-5">
              <p className="uppercase text-[#ff7700]">Our Mission</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Make Business Operations
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Work Better.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
              <p className="text-slate-300 max-w-lg">
                We bring together the people, processes and technology required to support modern
                businesses.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-400 pb-4">
                Our mission is to
              </div>
              <LineSyncGroup className="divide-y divide-white/10 border-y border-white/10">
                {MISSION_ITEMS.map((item, idx) => (
                  <LineSyncItem
                    key={item}
                    lane={idx % 2}
                    row={idx}
                    className="py-5 flex items-baseline gap-6"
                  >
                    <span className="font-mono text-[10px] tracking-[0.22em] text-[#ff7700] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-sans text-base sm:text-lg font-normal text-slate-100 leading-snug">
                      {item}
                    </span>
                  </LineSyncItem>
                ))}
              </LineSyncGroup>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 04 — OUR VALUES (Open Hairline Grid) */}
      <ScrollSheet className="z-[3] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-2xl">
            <p className="uppercase text-[#ff7700]">Our Values</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  What
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  Guides Us.
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {VALUES.map((val, idx) => (
              <LineSyncItem
                key={val.index}
                lane={idx % 3}
                row={Math.floor(idx / 3)}
                className="group pt-6 border-t border-white/10 hover:border-[#ff7700] transition-colors duration-300 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.28em] text-[#ff7700] tabular-nums">
                    {val.index}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-medium text-white tracking-[-0.01em] leading-snug">
                  {val.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{val.description}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 05 — WHAT WE DO (Interactive Editorial Capability Index) */}
      <ScrollSheet className="z-[4] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="uppercase text-[#ff7700]">What We Do</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    One Partner.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Multiple Business Capabilities.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-4 pb-1">
              <p className="text-slate-400">
                We bring specialized operational support together under one ecosystem.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10">
            {CAPABILITIES.map((cap, idx) => {
              const isOpen = activeCapability === idx;
              return (
                <div
                  key={cap.index}
                  className="relative border-b border-white/10 transition-colors"
                >
                  {isOpen && (
                    <motion.div
                      layoutId="aboutCapActiveBar"
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                      className="absolute top-[-1px] left-0 right-0 h-[1px] bg-[#ff7700] pointer-events-none"
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveCapability(isOpen ? -1 : idx)}
                    className="w-full py-7 sm:py-8 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700]"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-12 min-w-0">
                      <span
                        className={`font-mono text-[10px] tracking-[0.26em] tabular-nums shrink-0 transition-colors duration-200 ${
                          isOpen ? 'text-[#ff7700]' : 'text-slate-500'
                        }`}
                      >
                        {cap.index}
                      </span>
                      <span
                        className={`font-sans text-xl sm:text-2xl lg:text-[26px] font-light tracking-[-0.02em] leading-snug transition-colors duration-200 ${
                          isOpen ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {cap.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 transition-colors duration-200 ${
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
                        key="content"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="pb-8 pl-11 sm:pl-[74px] pr-4 max-w-3xl space-y-5"
                      >
                        <p className="text-slate-300 leading-relaxed">{cap.description}</p>
                        <button
                          type="button"
                          onClick={() => navigate(cap.path)}
                          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff7700] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{cap.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollSheet>

      {/* 06 — HOW WE WORK (Scroll-Scrubbed 5-Stage Progression) */}
      <ScrollSheet className="z-[5] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <p className="uppercase text-[#ff7700]">How We Work</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Understand. Build.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Execute. Improve.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div ref={processRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
              {/* Quiet base vertical rail */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-px bg-white/15"
              />
              {/* Scroll-linked orange progression rail */}
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? { scaleY: 1 } : { scaleY: processLineScale }}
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
                    <div className="sm:col-span-4 font-sans text-xl sm:text-2xl font-light text-white tracking-[-0.02em]">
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

      {/* 07 — OUR ECOSYSTEM (Global Reach & Monumental Metrics) */}
      <ScrollSheet className="z-[6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="uppercase text-[#ff7700]">Our Ecosystem</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Global Reach.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Connected Capabilities.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4 pb-1">
              <p className="text-slate-200">
                With more than five years of operational experience, a team of 50+ professionals and
                relationships across 20+ clients, we continue to develop capabilities that support
                businesses across different industries and markets.
              </p>
              <p className="text-slate-400">
                From the United States and Canada to international operations, our approach remains
                consistent: understand the business, build the right capabilities and deliver
                dependable execution.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            <AnimatedMetric target={5} suffix="+" unit="Years" label="Operational Experience" />
            <AnimatedMetric target={50} suffix="+" unit="Professionals" label="Dedicated Team" />
            <AnimatedMetric target={20} suffix="+" unit="Clients" label="Business Relationships" />
            <AnimatedMetric staticDisplay="24/7/365" label="Operational Support" />
          </div>
        </div>
      </ScrollSheet>

      {/* 08 — CLOSING MANIFESTO & CTAs */}
      <ScrollSheet className="z-[7] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                A Long-Term Vision, Built Through
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Everyday Execution.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <div className="max-w-2xl mx-auto space-y-4">
            <p className="text-slate-200">
              We believe the strength of a business is not measured by how much it promises, but by
              how consistently it delivers.
            </p>
            <p className="text-slate-400">
              At WAL GROUPS, we are building more than a service company. We are building an
              ecosystem of people, processes and technology that helps businesses move forward.
            </p>
          </div>

          <div className="pt-6 border-t border-white/10 max-w-md mx-auto space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-white">
              WAL GROUPS
            </div>
            <div className="font-sans text-sm italic text-slate-400">
              We Run the Backend. So You Can Run the Business.
            </div>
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
              <span>Let&apos;s Build Something Together</span>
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
