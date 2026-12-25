import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { TicketSystem } from '../components/TicketSystem';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';

interface Props {
  navigate: (path: string) => void;
}

export const RaiseTicketPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-black min-h-screen">
      {/* Hero */}
      <section className="hero-section bg-black text-white pt-24 pb-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <RevealMask immediate tilt={0.8} duration={0.55}>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#ff7700]">
              Client Support Portal
            </span>
          </RevealMask>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            <RevealMask immediate delay={0.08} tilt={1.4} duration={0.7}>
              Welcome to the Support Center
            </RevealMask>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: MOTION_EASE }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Submit a support ticket to reach our 24×7 operations specialists. Every request receives a unique ID so you can track progress and replies.
          </motion.p>
        </div>
      </section>

      {/* Portal Section */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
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
      </ScrollSheet>
    </div>
  );
};
