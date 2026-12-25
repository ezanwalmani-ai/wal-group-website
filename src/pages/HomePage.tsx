import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { useBooking } from '../context/BookingContext';
import { Motion1CinematicBackground } from '../components/Motion1CinematicBackground';
import { EcosystemFluencySection } from '../components/EcosystemFluencySection';
import { TimelineSection } from '../components/TimelineSection';
import { WhyPartnerSection } from '../components/WhyPartnerSection';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollKineticBand } from '../components/ScrollKineticBand';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import homeHeroBg from '../assets/images/home_hero_ops_backdrop_1798041571245.jpg';
import {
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
  const heroRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28, mass: 0.35 });

  const heroImageY = useTransform(smoothHeroScroll, [0, 1], ['0%', '16%']);
  const heroImageScale = useTransform(smoothHeroScroll, [0, 1], [1, 1.09]);
  const heroTextY = useTransform(smoothHeroScroll, [0, 1], ['0%', '-12%']);
  const heroTextOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.4]);

  const { scrollYProgress: ctaScroll } = useScroll({
    target: ctaRef,
    offset: ['start 96%', 'center 58%'],
  });
  const smoothCtaScroll = useSpring(ctaScroll, { stiffness: 120, damping: 22, mass: 0.4 });
  const ctaIconScale = useTransform(smoothCtaScroll, [0, 1], [0.58, 1]);
  const ctaIconRotate = useTransform(smoothCtaScroll, [0, 1], [-16, 0]);
  const ctaIconY = useTransform(smoothCtaScroll, [0, 1], [32, 0]);

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[82vh] flex items-center justify-center bg-[#000000] text-white overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src={homeHeroBg}
            alt="WAL GROUPS Operations Center at dusk"
            className="w-full h-full object-cover object-center opacity-55"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/95 via-[#000000]/75 to-[#000000]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/70 via-transparent to-[#000000]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,119,0,0.08),transparent_65%)] pointer-events-none" />
          <Motion1CinematicBackground />
        </motion.div>

        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full will-change-transform"
        >
          <div className="max-w-3xl space-y-6 text-left">
            <RevealMask as="div" immediate delay={0.04} duration={0.6}>
              <p className="text-xs sm:text-sm font-bold text-[#ff7700] uppercase tracking-widest">
                Backend Operations &amp; Outsourcing
              </p>
            </RevealMask>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              <RevealMask immediate delay={0.12} duration={0.75}>
                We Run the Backend.
              </RevealMask>{' '}
              <RevealMask immediate delay={0.26} duration={0.78}>
                <span className="text-[#ff7700]">So You Can Run the Business.</span>
              </RevealMask>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: MOTION_EASE }}
              className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal"
            >
              From daily operations to business growth, we bring the people, expertise and solutions to move your business forward.
            </motion.p>

            {/* Primary CTA focused on Discovery Call Booking */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: MOTION_EASE }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={openBookDemo}
                className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-base px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5 shrink-0" />
                <span>Book a Discovery Call</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => navigate('/services')}
                className="hero-secondary-btn bg-white/5 hover:bg-white/10 text-white font-semibold text-base px-7 py-3.5 rounded-xl border border-white/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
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
            className="mx-auto w-14 h-14 rounded-2xl bg-[#ff7700] text-slate-950 flex items-center justify-center shadow-[0_14px_34px_rgba(255,119,0,0.3)] will-change-transform"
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
                <span className="gold-text italic font-serif">Backend Operations?</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Book a 30-minute Discovery Call to see how WAL GROUPS can support your daily operations and long-term growth.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Discovery Call</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              Contact Team
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
