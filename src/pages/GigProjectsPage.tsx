import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

export const GigProjectsPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
            One-Time Fixed Scope Engagements
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Gig Projects for DSPs &amp; Trucking Companies
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Targeted expertise for specific operational challenges. Fixed timeline, fixed price, immediate impact without long-term commitment.
          </p>
        </div>
      </section>

      {/* Main Breakdown */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Gig 1 */}
          <div className="service-card glass-panel rounded-2xl p-7 sm:p-10 border border-white/10 space-y-6">
            <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-extrabold text-[#ff7700] uppercase tracking-wider">Gig Project 01</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Fountain to SmartRecruiters Migration</h2>
              </div>
              <span className="px-3.5 py-1.5 bg-white/5 text-[#ff7700] border border-[#ff7700]/30 rounded-full text-xs font-bold">
                4-Week Structured Rollout
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Complete migration of your entire recruitment ecosystem from Fountain to SmartRecruiters, executed in 4 weeks with zero candidate data loss and minimal disruption to hiring.
            </p>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Week-by-Week Rollout Plan</h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { wk: 'Week 1', task: 'Data Audit & System Field Mapping' },
                  { wk: 'Week 2', task: 'SmartRecruiters Environment Setup' },
                  { wk: 'Week 3', task: 'Phased Migration & Team Training' },
                  { wk: 'Week 4', task: 'Go-Live & Parallel Validation' },
                ].map((item) => (
                  <div key={item.wk} className="bg-black/40 p-3.5 rounded-lg border border-white/10">
                    <div className="font-extrabold text-[#ff7700]">{item.wk}</div>
                    <div className="text-slate-300 mt-1">{item.task}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 pt-2">
              <div className="text-xs font-bold text-emerald-400">
                Key Benefit: $50K+ Annual Platform Cost Reduction
              </div>
              <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 text-xs font-bold py-2.5 px-5 cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Gig 2 */}
          <div className="service-card glass-panel rounded-2xl p-7 sm:p-10 border border-white/10 space-y-6">
            <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-extrabold text-[#ff7700] uppercase tracking-wider">Gig Project 02</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Amazon DSP Audit Readiness Check</h2>
              </div>
              <span className="px-3.5 py-1.5 bg-white/5 text-[#ff7700] border border-[#ff7700]/30 rounded-full text-xs font-bold">
                2-Week Comprehensive Audit
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Continuous compliance monitoring that scans driver licenses, medical certificates, drug testing records, insurance certificates, and contracts for gaps or expirations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
                <div className="font-bold text-white">Driver Compliance</div>
                <div className="text-slate-300">Valid DL expirations, medical cards, drug testing, MVR status.</div>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
                <div className="font-bold text-white">Vehicle &amp; Fleet Compliance</div>
                <div className="text-slate-300">Insurance certificates per van, registration renewals, maintenance logs.</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 pt-2">
              <div className="text-xs font-bold text-emerald-400">
                Key Benefit: Walk into any Amazon audit 100% confident
              </div>
              <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 text-xs font-bold py-2.5 px-5 cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Gig 3 */}
          <div className="service-card glass-panel rounded-2xl p-7 sm:p-10 border border-white/10 space-y-6">
            <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-extrabold text-[#ff7700] uppercase tracking-wider">Gig Project 03</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">AI Voicebot for Timecard Reconciliation</h2>
              </div>
              <span className="px-3.5 py-1.5 bg-white/5 text-[#ff7700] border border-[#ff7700]/30 rounded-full text-xs font-bold">
                3-Week Deployment
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Automated AI voicebot that detects missing timecard punches, calls drivers in Spanish/English, guides them through corrections, and updates payroll systems.
            </p>

            <div className="p-6 bg-white/5 border border-white/10 rounded-xl space-y-3 text-center">
              <h3 className="text-xs font-bold text-[#ff7700] uppercase tracking-widest">4-Step Automated Flow</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold">
                {['1. DETECT Exception', '2. CALL Driver', '3. GUIDE Fix', '4. CONFIRM System'].map((step) => (
                  <div key={step} className="bg-black/40 p-3 rounded-lg border border-white/10 text-slate-200">
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 pt-2">
              <div className="text-xs font-bold text-emerald-400">
                Key Benefit: 100% timecard compliance before payroll deadlines
              </div>
              <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 text-xs font-bold py-2.5 px-5 cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Have a custom fixed-scope project?</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer">
            <span>Book a Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => navigate('/contact')} className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};
