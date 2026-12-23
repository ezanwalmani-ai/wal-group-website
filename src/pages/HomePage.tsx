import React from 'react';
import { useBooking } from '../context/BookingContext';
import { Motion1CinematicBackground } from '../components/Motion1CinematicBackground';
import { EcosystemFluencySection } from '../components/EcosystemFluencySection';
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
  Calendar,
  Shield,
  Cpu,
  ClipboardList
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
              Backend Operations &amp; Outsourcing
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              We Run the Backend.{' '}
              <span className="text-[#ff7700]">So You Can Run the Business.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed font-normal">
              From daily operations to business growth, we bring the people, expertise and solutions to move your business forward.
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
          </div>
        </div>
      </section>

      {/* PROVEN ECOSYSTEM FLUENCY — Continuous Right-to-Left Authentic Brand Logo Marquee */}
      <EcosystemFluencySection />

      {/* CORE SERVICES */}
      <MotionSection className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Our Core <span className="text-[#ff7700]">Services</span>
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.path}
                  type="button"
                  onClick={() => navigate(service.path)}
                  className="service-card group p-6 rounded-2xl bg-[#0b0b0d] border border-white/10 hover:border-[#ff7700]/60 transition-colors flex items-start justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <Icon className="w-5 h-5 text-[#ff7700] accent-icon shrink-0 mt-0.5" />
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
