import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { TicketSystem } from '../components/TicketSystem';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { LineSyncGroup, LineSyncColumn } from '../components/LineSyncGrid';
import { EmailLink } from '../components/EmailLink';

interface Props {
  navigate: (path: string) => void;
}

export const RaiseTicketPage: React.FC<Props> = ({ navigate }) => {
  return (
    <div className="font-sans text-slate-100 bg-[#000000] min-h-screen">
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="bg-[#000000] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-8 space-y-5">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                CLIENT SUPPORT · 24×7 OPERATIONS DESK
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Support
              </RevealMask>{' '}
              <RevealMask immediate delay={0.2} duration={0.72}>
                <span className="text-[#ff7700]">Center.</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Submit a ticket to reach our operations specialists. Every request receives a unique
              tracking ID so you can follow updates and replies in one place.
            </motion.p>
          </LineSyncColumn>

          <LineSyncColumn role="glide" intensity={0.6} className="lg:col-span-4 lg:text-right space-y-2">
            <p className="text-xs text-slate-400">Direct email escalation</p>
            <div className="lg:flex lg:justify-end">
              <EmailLink email="thewalgroupinfo@gmail.com" />
            </div>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. TICKET PORTAL SHEET */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 accent-icon" />
              <span>Back to Home</span>
            </button>
            <span className="text-xs text-slate-400">24×7 Dispatch &amp; Operations Desk</span>
          </div>

          <TicketSystem />
        </div>
      </ScrollSheet>
    </div>
  );
};
