import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TicketSystem } from '../components/TicketSystem';

interface Props {
  navigate: (path: string) => void;
}

export const RaiseTicketPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-black min-h-screen">
      {/* Hero */}
      <section className="hero-section bg-black text-white py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#ff7700]">
            Client Support Portal
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Welcome to the Support Center
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Submit a support ticket to reach our 24×7 operations specialists. Every request receives a unique ID so you can track progress and replies.
          </p>
        </div>
      </section>

      {/* Portal Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff7700] hover:text-[#ff9900] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 accent-icon" />
              <span>Back to Home</span>
            </button>
            <span className="text-xs text-slate-400 font-medium">24×7 Dispatch &amp; Operations Desk</span>
          </div>

          <TicketSystem />
        </div>
      </section>
    </div>
  );
};
