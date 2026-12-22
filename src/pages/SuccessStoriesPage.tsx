import React from 'react';
import { ArrowRight, Quote, TrendingUp } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const CASE_STUDIES = [
  {
    tag: 'Midwest Regional DSP • 45 to 75 Vans',
    title: 'Scaling 67% During Peak Season Without Adding Headcount',
    summary:
      'This DSP won additional routes requiring rapid scaling from 45 to 75 vans in just 4 months. Wal Group deployed AI-assisted driver screening, dedicated 24/7 dispatch coverage, and automated payroll reconciliation.',
    quote:
      'Wal Group made our growth possible. We could not have scaled this fast without them, and we certainly could not have maintained our quality.',
    author: 'DSP Owner, Midwest',
    headlineMetric: '45 → 75 Vans',
    metrics: [
      '45% Operational Cost Savings',
      '12-Pt Scorecard Improvement',
      '0 Compliance Violations',
    ],
  },
  {
    tag: 'West Coast DSP • 60 Vans',
    title: 'Turnaround: From Bottom 10% to Top 20% Ranking in 90 Days',
    summary:
      'Struggling with low safety scores and 120% driver turnover, this DSP partnered with Wal Group for proactive Netradyne monitoring, intensive driver coaching, and streamlined onboarding.',
    quote:
      'Six months ago, I was worried about losing my contract. Today, we are one of the top performers in our station.',
    author: 'West Coast DSP Owner',
    headlineMetric: 'Bottom 10% → Top 20%',
    metrics: [
      '70% Violation Reduction',
      'Turnover Cut 120% → 65%',
      '$200K+ Annual Savings',
    ],
  },
];

export const SuccessStoriesPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
            <TrendingUp className="w-4 h-4 accent-icon" />
            <span>Proven Operational Track Record</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            Client Success Stories
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Real operational turnarounds and measurable savings for Amazon DSPs and logistics teams across the United States.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.title}
              className="service-card glass-panel rounded-2xl p-7 sm:p-10 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold text-[#ff7700] uppercase tracking-wider block">
                  {study.tag}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {study.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {study.summary}
                </p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-xs sm:text-sm italic text-slate-200">
                  <Quote className="w-4 h-4 text-[#ff7700] inline mr-1.5" />
                  &ldquo;{study.quote}&rdquo; &mdash; {study.author}
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/5 border border-white/10 p-6 rounded-xl space-y-3 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#ff7700]">
                  {study.headlineMetric}
                </div>
                {study.metrics.map((metric) => (
                  <div key={metric} className="text-xs sm:text-sm text-slate-300 font-medium">
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ready to write your turnaround story?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Book a Discovery Call to walk through your station metrics and see where we can recover time and margin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={openBookDemo}
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
