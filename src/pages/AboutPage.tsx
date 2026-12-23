import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { IndustriesSlider } from '../components/IndustriesSlider';
import { useBooking } from '../context/BookingContext';
import officeInteriorImg from '../assets/images/bengaluru_office_interior_1798018885940.jpg';

interface AboutPageProps {
  navigate: (path: string) => void;
}

const CORE_VALUES = [
  {
    title: 'Relationships Before Transactions',
    description: 'We value long-term partnerships over short-term business.',
  },
  {
    title: 'Ownership Over Excuses',
    description: 'We believe in responsibility, communication, and following through.',
  },
  {
    title: 'People Behind Every Process',
    description: 'Technology makes operations smarter, but good people make relationships stronger.',
  },
  {
    title: 'Growth Without Boundaries',
    description:
      'We help businesses build the operational foundation to grow without unnecessary complexity.',
  },
];

const ABOUT_STATS = [
  { value: '5+ Years', label: 'Operational Experience' },
  { value: '50+', label: 'Dedicated Professionals' },
  { value: '20+', label: 'Clients Across International Markets' },
  { value: '24×7×365', label: 'Operational Support' },
];

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HERO */}
      <section className="bg-[#000000] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold text-[#ff7700] uppercase tracking-[0.16em]">
              OUR STORY · OUR PHILOSOPHY
            </p>
            <h1
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              We Believe in Relationships.{' '}
              <span className="text-[#ff7700]">Business Follows.</span>
            </h1>
            <p className="text-base sm:text-lg font-medium text-slate-200">
              Good Business Starts With Good People.
            </p>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
              WAL GROUPS was built around a simple belief: successful businesses are built on strong
              relationships, reliable people, and knowing someone has your back.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <img
                src={officeInteriorImg}
                alt="WAL GROUPS team working inside our office"
                loading="eager"
                decoding="async"
                width={1200}
                height={900}
                className="w-full h-auto aspect-[4/3] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-3xl mx-auto space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed">
          <p>
            With over five years of operational experience, WAL GROUPS supports logistics-driven
            businesses, Amazon DSPs, Amazon Freight Partners, and growing organizations across time
            zones.
          </p>
          <p>
            Our team of 50+ professionals brings together dispatch, recruitment, HR, payroll,
            accounting, procurement, compliance, digital solutions, and AI-powered automation —
            keeping everyday operations moving so your leadership can focus on what comes next.
          </p>
          <p>
            We take time to understand the people behind every business, learn how they operate, and
            build relationships that grow stronger over time. Because when our clients grow, we grow
            with them.
          </p>
          <p className="pt-2 text-base sm:text-lg font-semibold text-white">
            We don&apos;t believe in being just another vendor on your list. We believe in becoming
            the team you can count on.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#000000] border-y border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Our Core <span className="text-[#ff7700]">Values</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {CORE_VALUES.map((value) => (
              <div key={value.title} className="pt-4 border-t border-white/10 space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-white">{value.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING MESSAGE & CTA */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2
            className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Your Business Is Your Vision.{' '}
            <span className="text-[#ff7700]">Helping You Move It Forward Is Ours.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            WAL GROUPS — Built on Relationships. Driven by Operations. Focused on Your Growth.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row justify-center items-center gap-3">
            <button
              type="button"
              onClick={openBookDemo}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Discovery Call</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3 rounded-xl border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE (Auto-swiping carousel) */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Industries We Serve</h2>
            <p className="text-sm text-slate-300">
              Explore how our marketing operations adapt across diverse industry verticals.
            </p>
          </div>
          <IndustriesSlider />
        </div>
      </section>
    </div>
  );
};
