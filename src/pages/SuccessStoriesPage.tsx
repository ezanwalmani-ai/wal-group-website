import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Quote, TrendingUp } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { LineSyncGroup, LineSyncColumn } from '../components/LineSyncGrid';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';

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
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <RevealMask immediate tilt={0.8} duration={0.55}>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
              <TrendingUp className="w-4 h-4 accent-icon" />
              <span>Proven Operational Track Record</span>
            </div>
          </RevealMask>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            <RevealMask immediate delay={0.08} tilt={1.4} duration={0.7}>
              Client Success Stories
            </RevealMask>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: MOTION_EASE }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Real operational turnarounds and measurable savings for Amazon DSPs and logistics teams across the United States.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <ScrollSheet
        className="z-[1] bg-[#000000] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto space-y-8">
          {CASE_STUDIES.map((study, idx) => (
            <LineSyncGroup
              key={study.title}
              mode="split"
              className="service-card glass-panel rounded-2xl p-7 sm:p-10 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-shadow"
            >
              <LineSyncColumn role="anchor" intensity={0.65} className="lg:col-span-8 space-y-4">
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
              </LineSyncColumn>

              <LineSyncColumn role="glide" intensity={0.7 + idx * 0.1} className="lg:col-span-4 bg-white/5 border border-white/10 p-6 rounded-xl space-y-3 text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#ff7700]">
                  {study.headlineMetric}
                </div>
                {study.metrics.map((metric) => (
                  <div key={metric} className="text-xs sm:text-sm text-slate-300 font-medium">
                    {metric}
                  </div>
                ))}
              </LineSyncColumn>
            </LineSyncGroup>
          ))}
        </div>
      </ScrollSheet>

      {/* Bottom CTA */}
      <ScrollSheet
        className="z-[2] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            <BaselineRow>
              <BaselineSegment index={0} total={2}>Ready to write</BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>your turnaround story?</BaselineSegment>
            </BaselineRow>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Book a Discovery Call to walk through your station metrics and see where we can recover time and margin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer"
            >
              Contact Our Team
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
