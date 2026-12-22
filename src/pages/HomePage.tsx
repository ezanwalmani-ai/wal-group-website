import React from 'react';
import { motion } from 'motion/react';
import { useBooking } from '../context/BookingContext';
import { Motion1CinematicBackground } from '../components/Motion1CinematicBackground';
import { StatsCounter } from '../components/StatsCounter';
import { MotionSection } from '../components/MotionSection';
import { AnimatedImage } from '../components/AnimatedImage';
import { TimelineSection } from '../components/TimelineSection';
import {
  ArrowRight,
  Monitor,
  Headphones,
  Calculator,
  Users,
  Truck,
  BarChart3,
  MapPin,
  Calendar,
  Shield,
  Cpu,
  Globe
} from 'lucide-react';

interface HomePageProps {
  navigate: (path: string) => void;
}

interface CoreServiceItem {
  title: string;
  description: string;
  cta: string;
  path: string;
  icon: React.ElementType;
  imageBase?: string;
  imageAlt?: string;
  accent?: boolean;
}

const CORE_SERVICES: CoreServiceItem[] = [
  {
    title: 'Website Design & Development',
    description: 'Modern business websites, custom portals, and responsive SEO builds.',
    cta: 'Explore Web Dev',
    path: '/website-design-development',
    icon: Monitor,
    imageBase: '/images/services/web-design-dev',
    imageAlt: 'Website Design & Development Background',
  },
  {
    title: 'DSP Dispatch Support Services',
    description: '24×7 Amazon Cortex & Netradyne route tracking and DVIC alerts.',
    cta: 'Explore DSP Dispatch',
    path: '/dsp-dispatch-support',
    icon: Headphones,
    imageBase: '/images/services/dsp-dispatch',
    imageAlt: 'DSP Dispatch Support Background',
  },
  {
    title: 'DSP Accounting & Payroll Services',
    description: 'Certified QBO & ADP weekly payroll, invoice validation, and audits.',
    cta: 'Explore Accounting',
    path: '/dsp-accounting-payroll',
    icon: Calculator,
    imageBase: '/images/services/dsp-accounting',
    imageAlt: 'DSP Accounting & Payroll Background',
  },
  {
    title: 'DSP HR & Recruitment Services',
    description: 'SmartRecruiters automation & bilingual AI voicebot driver hiring.',
    cta: 'Explore Recruitment',
    path: '/dsp-hr-recruitment',
    icon: Users,
    imageBase: '/images/services/dsp-hr-recruitment',
    imageAlt: 'DSP HR & Recruitment Background',
  },
  {
    title: 'AFP Dispatch Support Services',
    description: 'Amazon Relay load booking, shift oversight & live HOS monitoring.',
    cta: 'Explore AFP Dispatch',
    path: '/afp-dispatch-support',
    icon: Truck,
    imageBase: '/images/services/afp-dispatch',
    imageAlt: 'AFP Dispatch Support Background',
  },
  {
    title: 'AFP Accounting & TMS Management',
    description: 'Per-load profitability, IFTA filing & Alvys / AscendTMS books.',
    cta: 'Explore AFP Accounting',
    path: '/afp-accounting-tms',
    icon: BarChart3,
    imageBase: '/images/services/afp-accounting',
    imageAlt: 'AFP Accounting & TMS Reconciliation Background',
  },
  {
    title: 'Dedicated Lane Services',
    description: 'Complete 12-step POD lifecycle dispatch and BOL verification.',
    cta: 'Explore Dedicated Lanes',
    path: '/dedicated-lane-services',
    icon: MapPin,
    imageBase: '/images/services/dedicated-lanes',
    imageAlt: 'Dedicated Lane POD Lifecycle Background',
  },
  {
    title: 'All BPO & Growth Services',
    description: 'HR BPO, Virtual Assistants, Digital Marketing, and full service catalog.',
    cta: 'View All Services',
    path: '/services',
    icon: Globe,
    accent: true,
  },
];

const ECOSYSTEM_BADGES = [
  'Amazon Cortex',
  'Netradyne',
  'SmartRecruiters',
  'Amazon Relay',
  'QuickBooks & ADP',
];

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HERO SECTION */}
      <section className="relative min-h-[76vh] flex items-center justify-center bg-[#000000] text-white overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <AnimatedImage
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            alt="Logistics Operations Control Room"
            containerClassName="w-full h-full opacity-15"
            className="w-full h-full object-cover object-center"
            width={1920}
            height={1080}
            sizes="100vw"
            entranceAnimation="fadeIn"
            hoverEffect="none"
            priority={true}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/92 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,119,0,0.1),transparent_65%)] pointer-events-none" />
          <Motion1CinematicBackground />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl space-y-6 text-left">
            <p className="text-xs sm:text-sm font-bold text-[#ff7700] uppercase tracking-widest">
              24×7×365 Backend Operations &amp; Outsourcing
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              We Run the Backend.{' '}
              <span className="text-[#ff7700]">So You Can Run the Business.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal">
              Smart outsourcing, streamlined delivery services, and professional websites — engineered for Amazon DSPs, Amazon Freight Partners, and growing logistics fleets.
            </p>

            {/* Primary CTA focused on Discovery Call Booking */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={openBookDemo}
                className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-base px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5 shrink-0" />
                <span>Book a Discovery Call</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/services')}
                className="hero-secondary-btn bg-white/5 hover:bg-white/10 text-white font-semibold text-base px-7 py-3.5 rounded-xl border border-white/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Single-line ecosystem fluency strip */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap lg:flex-nowrap items-center gap-2 text-[11px] xl:text-xs text-slate-400">
              <span className="font-bold text-[#ff7700] uppercase tracking-wider whitespace-nowrap shrink-0">
                PROVEN ECOSYSTEM FLUENCY:
              </span>
              {ECOSYSTEM_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="bg-white/5 px-2.5 py-1 rounded-md border border-white/10 whitespace-nowrap"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES GRID */}
      <MotionSection className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Our Core <span className="gold-text italic font-serif">Services</span>
            </h2>
            <p className="text-sm text-slate-400 font-normal">
              Specialized backend operations and web solutions for Amazon DSPs, AFPs, and fleets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.path}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => navigate(service.path)}
                  className={`service-card relative p-5 border transition-colors flex flex-col justify-between group cursor-pointer overflow-hidden rounded-xl ${
                    service.accent
                      ? 'bg-[#0f1624]/85 border-[#ff7700]/35 hover:border-[#ff7700]'
                      : 'bg-[#0b101b]/85 border-white/10 hover:border-[#ff7700]/60'
                  }`}
                >
                  {service.imageBase && (
                    <div className="service-card-bg absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-xl">
                      <picture>
                        <source
                          srcSet={`${service.imageBase}-400.avif 400w, ${service.imageBase}-800.avif 800w`}
                          type="image/avif"
                          sizes="(max-width: 768px) 100vw, 320px"
                        />
                        <source
                          srcSet={`${service.imageBase}-400.webp 400w, ${service.imageBase}-800.webp 800w`}
                          type="image/webp"
                          sizes="(max-width: 768px) 100vw, 320px"
                        />
                        <img
                          src={`${service.imageBase}.jpg`}
                          alt={service.imageAlt || ''}
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={600}
                          className="w-full h-full object-cover object-center opacity-15 group-hover:opacity-25 transition-opacity duration-300"
                        />
                      </picture>
                      <div className="service-card-overlay absolute inset-0 bg-gradient-to-b from-[#080d17]/75 via-[#05080f]/82 to-[#020408]/92" />
                    </div>
                  )}

                  <div className="relative z-10 space-y-2.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 rounded-lg bg-white/5 border border-white/10 text-[#ff7700] flex items-center justify-center">
                        <Icon className="w-4 h-4 accent-icon" />
                      </div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(service.path);
                    }}
                    className="relative z-10 mt-4 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#ff7700] cursor-pointer"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* STATS & SOCIAL PROOF STRIP */}
      <StatsCounter />

      {/* HOW IT WORKS TIMELINE */}
      <TimelineSection navigate={navigate} />

      {/* WHY PARTNER WITH US */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#ff7700]">
                Your Operational Backbone
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Why Partner <span className="gold-text italic font-serif">With Us</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                We combine deep Amazon ecosystem fluency with structured workflows and AI automation under one coordinated team — acting as a direct extension of your leadership.
              </p>

              <div className="space-y-3 pt-1">
                <div className="p-4 rounded-xl glass-panel border-subtle flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-white/5 text-[#ff7700] border border-white/10 shrink-0 mt-0.5">
                    <Shield className="w-4 h-4 accent-icon" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">End-to-End Ownership, Not Just Support</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">
                      From recruitment and dispatch to payroll and compliance, we stay accountable for every SLA and outcome.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-panel border-subtle flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-white/5 text-[#ff7700] border border-white/10 shrink-0 mt-0.5">
                    <Cpu className="w-4 h-4 accent-icon" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">AI-Driven Efficiency with Human Oversight</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">
                      Automate repetitive screening and timecard follow-ups while experienced specialists handle live escalations.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl glass-panel border-subtle flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-white/5 text-[#ff7700] border border-white/10 shrink-0 mt-0.5">
                    <BarChart3 className="w-4 h-4 accent-icon" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Measurable Cost &amp; Compliance Impact</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-1">
                      Tracked against clear KPIs: lower cost per hire, fewer safety infractions, and 100% verified payroll.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AnimatedImage
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                alt="Wal Group Operations Team Collaborating"
                containerClassName="relative rounded-2xl overflow-hidden border border-white/10 shadow-lg"
                className="w-full h-full object-cover opacity-85"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 600px"
                entranceAnimation="scaleUp"
                hoverEffect="none"
                overlay={
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
                    <div className="image-caption-overlay absolute bottom-5 left-5 right-5 text-white space-y-1 z-10 pointer-events-none">
                      <div className="text-xs font-bold text-[#ff7700] uppercase tracking-wider">
                        Operational Excellence
                      </div>
                      <div className="text-base sm:text-lg font-bold text-white">
                        24×7 Operations Command Center
                      </div>
                      <div className="text-xs text-slate-200">
                        Dedicated specialists working alongside your leadership team.
                      </div>
                    </div>
                  </>
                }
              />
            </div>
          </div>
        </div>
      </MotionSection>

      {/* FINAL CALL TO ACTION BANNER */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-white text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Streamline Your{' '}
            <span className="gold-text italic font-serif">Backend Operations?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Book a 30-minute Discovery Call to explore how Wal Group can lower operational costs while keeping your fleet fully compliant.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
            <button
              type="button"
              onClick={openBookDemo}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Discovery Call</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              Contact Team
            </button>
          </div>
        </div>
      </MotionSection>
    </div>
  );
};
