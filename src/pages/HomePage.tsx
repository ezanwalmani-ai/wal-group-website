import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { useBooking } from '../context/BookingContext';
import { SpaceGlobeHero } from '../components/SpaceGlobeHero';
import { EcosystemFluencySection } from '../components/EcosystemFluencySection';
import { TimelineSection } from '../components/TimelineSection';
import { WhyPartnerSection } from '../components/WhyPartnerSection';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollKineticBand } from '../components/ScrollKineticBand';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import {
  ArrowDown,
  ArrowRight,
  Monitor,
  Headphones,
  Calculator,
  Users,
  Truck,
  Calendar,
  ClipboardList,
  Link2
} from 'lucide-react';

interface HomePageProps {
  navigate: (path: string) => void;
}

interface CoreServiceItem {
  title: string;
  description: string;
  path: string;
  icon: React.ElementType;
}

const CORE_SERVICES: CoreServiceItem[] = [
  {
    title: 'DSP Dispatch Support Services',
    description: '24×7 Amazon Cortex route monitoring and safety alerts.',
    path: '/dsp-dispatch-support',
    icon: Headphones,
  },
  {
    title: 'DSP Accounting & Payroll',
    description: 'Weekly payroll, invoice audits, and financial reporting.',
    path: '/dsp-accounting-payroll',
    icon: Calculator,
  },
  {
    title: 'AFP Dispatch & Fleet Support',
    description: 'Amazon Relay load booking, HOS tracking, and dispatch.',
    path: '/afp-dispatch-support',
    icon: Truck,
  },
  {
    title: 'HR & Recruitment',
    description: 'Driver sourcing, onboarding, and everyday HR support.',
    path: '/dsp-hr-recruitment',
    icon: Users,
  },
  {
    title: 'Procurement Operations',
    description: 'Purchase orders, supplier coordination, and vendor admin.',
    path: '/services/procurement-operations-support',
    icon: ClipboardList,
  },
  {
    title: 'Website Design & Development',
    description: 'Business websites, custom portals, and SEO-ready builds.',
    path: '/website-design-development',
    icon: Monitor,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28, mass: 0.35 });

  const heroTextY = useTransform(smoothHeroScroll, [0, 1], ['0%', '-10%']);
  const heroTextOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.35]);

  const { scrollYProgress: ctaScroll } = useScroll({
    target: ctaRef,
    offset: ['start 96%', 'center 58%'],
  });
  const smoothCtaScroll = useSpring(ctaScroll, { stiffness: 120, damping: 22, mass: 0.4 });
  const ctaIconScale = useTransform(smoothCtaScroll, [0, 1], [0.58, 1]);
  const ctaIconRotate = useTransform(smoothCtaScroll, [0, 1], [-16, 0]);
  const ctaIconY = useTransform(smoothCtaScroll, [0, 1], [32, 0]);

  const handleScrollDown = () => {
    const nextSection = heroRef.current?.nextElementSibling as HTMLElement | null;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HERO SECTION — Generative 3D Fibonacci Dot-Sphere & Orbital System */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[88vh] flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        {/* Retina-sharp right-side 220-node 3D dot-sphere, starfield, rings & satellites */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <SpaceGlobeHero scrollMotionValue={prefersReduced ? undefined : smoothHeroScroll} />
          {/* Gentle vertical scrim on mobile only so upper copy stays razor sharp above the lower sphere */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0 bg-gradient-to-b from-[#000000]/75 via-[#000000]/40 to-transparent"
          />
        </div>

        {/* Hero Narrative — left-aligned on clean dark space opposite the right-side dot-sphere */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-lg md:max-w-[430px] lg:max-w-[520px] xl:max-w-[580px] space-y-6 text-left">
            <RevealMask as="div" immediate delay={0.04} duration={0.6}>
              <p className="uppercase text-[#ff6a00]">
                Backend Operations &amp; Outsourcing
              </p>
            </RevealMask>

            <h1
              className="text-white !text-[clamp(1.95rem,3.6vw,3.55rem)] !leading-[1.06] tracking-[-0.03em]"
              style={{ textWrap: 'balance' }}
            >
              <RevealMask immediate delay={0.12} duration={0.75} className="block">
                We Run the Backend.
              </RevealMask>{' '}
              <RevealMask immediate delay={0.26} duration={0.78} className="block mt-1">
                <span className="text-[#ff6a00]">So You Can Run the Business.</span>
              </RevealMask>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: MOTION_EASE }}
              className="text-slate-300 max-w-md leading-relaxed"
            >
              From daily operations to business growth, we bring the people, expertise and solutions to move your business forward.
            </motion.p>

            {/* Primary CTA focused on Discovery Call Booking */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: MOTION_EASE }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5 sm:gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={openBookDemo}
                className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 backdrop-blur-xs transition-colors flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Schedule a Meeting</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => navigate('/services')}
                className="btn-glass hero-secondary-btn bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 backdrop-blur-xs transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Quiet bottom scroll cue */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={handleScrollDown}
            className="group inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff6a00] rounded-sm py-1"
            aria-label="Scroll to explore WAL GROUPS"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] whitespace-nowrap">
              Scroll
            </span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center text-[#ff6a00]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>

          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
            Logistics · Operations · Digital
          </span>
        </div>
      </section>

      {/* PROVEN ECOSYSTEM FLUENCY — Continuous Right-to-Left Authentic Brand Logo Marquee */}
      <EcosystemFluencySection />

      {/* CORE SERVICES — Layered Rounded Sheet */}
      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Our Core
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Services</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Dedicated teams for fleet operations, back-office support, and digital growth.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/services')}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff7700] hover:text-[#ff8f2e] transition-colors cursor-pointer whitespace-nowrap shrink-0 group"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4 accent-icon transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <LineSyncItem
                  key={service.path}
                  lane={index % 3}
                  row={Math.floor(index / 3)}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.985 }}
                  className="flex"
                >
                  <button
                    type="button"
                    onClick={() => navigate(service.path)}
                    className="service-card group w-full h-full p-6 rounded-2xl bg-[#0b0b0d] border border-white/10 hover:border-[#ff7700]/60 transition-colors flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <Icon className="w-5 h-5 text-[#ff7700] accent-icon shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-base font-bold text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#ff7700] accent-icon shrink-0 mt-1 transition-all duration-200 group-hover:translate-x-1" />
                  </button>
                </LineSyncItem>
              );
            })}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* HOW IT WORKS TIMELINE */}
      <TimelineSection navigate={navigate} />

      {/* WHY PARTNER WITH WAL GROUPS */}
      <WhyPartnerSection />

      {/* SCROLL-LINKED VELOCITY KINETIC TYPOGRAPHY BAND */}
      <ScrollKineticBand />

      {/* FINAL CALL TO ACTION BANNER — Layered Rounded Sheet */}
      <ScrollSheet className="z-[5] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-white text-center">
        <div ref={ctaRef} className="max-w-3xl mx-auto space-y-5">
          <motion.div
            style={{ scale: ctaIconScale, rotate: ctaIconRotate, y: ctaIconY }}
            className="mx-auto w-14 h-14 rounded-2xl bg-transparent border border-white/25 text-[#ff7700] flex items-center justify-center will-change-transform"
            aria-hidden="true"
          >
            <Link2 className="w-7 h-7 stroke-[2.4]" />
          </motion.div>

          <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.1]">
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Ready to Streamline Your
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="gold-text">Backend Operations?</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Schedule a 30-minute meeting to see how WAL GROUPS can support your daily operations and long-term growth.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Schedule a Meeting</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-glass btn-secondary bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors cursor-pointer"
            >
              Contact Team
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
