import React from 'react';
import { Target, Rocket, Star, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { MotionSection } from '../components/MotionSection';
import { IndustriesSlider } from '../components/IndustriesSlider';
import { useBooking } from '../context/BookingContext';

interface AboutPageProps {
  navigate: (path: string) => void;
}

const PILLARS = [
  {
    title: 'Purpose',
    icon: Target,
    quote:
      'To deploy 5+ years of operational experience, knowledge, and modern technology to reduce client operational costs while helping them exceed previous performance benchmarks.',
  },
  {
    title: 'Mission',
    icon: Rocket,
    quote:
      'To leverage industry expertise, structured processes, and AI-driven workflows so logistics and growing businesses reduce complexity, optimize costs, and scale reliably.',
  },
  {
    title: 'Employee Motto',
    icon: Star,
    quote:
      'We devote ourselves to helping businesses simplify operations, cut unnecessary overhead, and build dependable backend systems that grow with confidence.',
  },
];

const CAPABILITIES = [
  {
    title: 'Robust Digital Platforms',
    desc: 'Responsive websites and custom portals built for speed, trust, and operational visibility.',
  },
  {
    title: 'Automation-Driven Workflows',
    desc: 'Streamlined hiring, timecard audits, and reporting that cut manual errors.',
  },
  {
    title: 'Strategic Digital Growth',
    desc: 'Targeted SEO, ads, and CRM automation designed for measurable lead flow.',
  },
  {
    title: 'Scalable Backend Systems',
    desc: '24×7×365 dispatch, payroll, and BPO teams engineered to expand with your fleet.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HERO SECTION */}
      <section className="relative bg-[#000000] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(255,119,0,0.08),transparent_65%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs sm:text-sm font-bold text-[#ff7700] uppercase tracking-widest">
              About Wal Group
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              Relationships First.{' '}
              <span className="text-[#ff7700]">Business Follows.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
              We invest time in understanding your business model, fleet goals, and bottlenecks before recommending a single workflow — becoming a dependable extension of your leadership team.
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
              alt="Wal Group Leadership Team"
              containerClassName="rounded-2xl overflow-hidden border border-white/10 shadow-lg"
              className="w-full h-auto object-cover"
              width={800}
              height={550}
              entranceAnimation="fadeIn"
              hoverEffect="none"
              priority={true}
            />
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="glass-panel p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff7700]">Who We Are</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Your Operational Backbone
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              With 5+ years supporting Amazon DSPs, Amazon Freight Partners, trucking fleets, and growing companies, our consultative model ensures every solution fits your exact operation — never a one-size-fits-all template.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAPABILITIES.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#ff7700] shrink-0 accent-icon" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-6">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-white/5 border border-[#ff7700]/30 space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff7700]">
                Our Commitment
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                &ldquo;We are not just service providers — we are growth partners focused on delivering practical, secure, scalable, and results-oriented backend operations.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* CORE PILLARS (Directly readable on desktop & mobile) */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Our Core <span className="gold-text italic font-serif">Pillars</span>
            </h2>
            <p className="text-slate-400 text-sm">
              The principles that guide every dispatch desk, payroll audit, and client partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-panel p-6 sm:p-7 flex flex-col gap-4 hover:border-[#ff7700]/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 text-[#ff7700] border border-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 accent-icon" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{pillar.quote}</p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* CTA */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Let&apos;s Work <span className="gold-text italic font-serif">Together</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Discover how Wal Group can lower backend overhead while strengthening compliance and performance.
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
              onClick={() => navigate('/services')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </MotionSection>

      {/* INDUSTRIES WE SERVE (Auto-swiping carousel) */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Industries We Serve</h2>
            <p className="text-sm text-slate-300">
              Explore how our marketing operations adapt across diverse industry verticals.
            </p>
          </div>
          <IndustriesSlider />
        </div>
      </MotionSection>
    </div>
  );
};
