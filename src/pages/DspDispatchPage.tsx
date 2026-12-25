import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, Clock, AlertTriangle, ArrowRight, Video, FileText, Activity } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const FEATURES = [
  { icon: Activity, title: 'Amazon Cortex Expertise', desc: 'Managing route assignments, real-time adjustments, route pacing, and delivery metric protection.' },
  { icon: Video, title: 'Netradyne Driveri Mastery', desc: 'Active monitoring of the Driveri dashboard for real-time alerts, coachable moments, and instant driver intervention.' },
  { icon: FileText, title: 'DVIC Checklist Management', desc: 'Tracking Daily Vehicle Inspection Checklist completion before vans roll out and following up on vehicle defects.' },
  { icon: AlertTriangle, title: 'Violation Alert & Disputes', desc: 'Immediate footage review, context gathering, and submitting evidence-backed disputes directly into Amazon portals.' },
  { icon: ShieldCheck, title: 'Driver Scorecard Tracking', desc: 'Daily driver and fleet scorecard tracking to identify coaching needs before standings drop.' },
  { icon: Clock, title: '3-Shift Continuous Overlap', desc: 'Dedicated night shift for overnight returns, morning loadouts, and full weekend/holiday staffing.' },
];

const WORKFLOW = [
  '1. Detection',
  '2. Review (15 min)',
  '3. Evidence Gathering',
  '4. Dispute Filing',
  '5. Status Tracking',
  '6. Outcome Coaching',
];

export const DspDispatchPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      {/* Hero */}
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup mode="split" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <LineSyncColumn role="anchor" className="lg:col-span-7 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
                Amazon DSP Operations
              </span>
            </RevealMask>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              <RevealMask immediate delay={0.12} duration={0.7}>
                DSP Dispatch Support Services
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              24×7×365 dispatch operations that never miss a beat. Amazon Cortex power users and Netradyne safety specialists keeping your vans compliant, safe, and on schedule.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.3, ease: MOTION_EASE }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.button
                onClick={openBookDemo}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold cursor-pointer"
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                onClick={() => navigate('/contact')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="btn-secondary px-6 py-3.5 text-sm font-semibold cursor-pointer"
              >
                Contact Dispatch Team
              </motion.button>
            </motion.div>
          </LineSyncColumn>
          <LineSyncColumn role="glide" intensity={0.85} className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
              alt="Netradyne and Cortex Command Center Screen"
              containerClassName="rounded-2xl overflow-hidden border border-white/10"
              className="w-full h-auto object-cover"
              width={800}
              height={550}
              entranceAnimation="scaleUp"
              hoverEffect="zoom"
              priority={true}
            />
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* Overview & Key Features */}
      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-3">
            <h2 className="text-2xl font-extrabold text-white">
              <ScrollTextReveal shiftX={-12} shiftY={34} tilt={1.6}>
                24×7×365 End-to-End Coverage
              </ScrollTextReveal>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Our DSP Dispatch Support team provides end-to-end dispatch operations specifically designed for Amazon Delivery Service Partners. We combine deep expertise in Amazon&apos;s Cortex platform with comprehensive Netradyne knowledge to keep your drivers safe, compliant, and productive across three overlapping shifts.
            </p>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }, idx) => (
              <LineSyncItem
                key={title}
                lane={idx % 3}
                row={Math.floor(idx / 3)}
                whileHover={{ y: -5 }}
                className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-3"
              >
                <Icon className="w-7 h-7 text-[#ff7700] accent-icon" />
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>

          {/* Dispute Workflow */}
          <div className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-5">
            <h3 className="text-xl font-bold text-[#ff7700]">
              <BaselineRow>
                <BaselineSegment index={0} total={2}>Violation Dispute</BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>Management Workflow</BaselineSegment>
              </BaselineRow>
            </h3>
            <LineSyncGroup className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center text-xs font-semibold">
              {WORKFLOW.map((step, idx) => (
                <LineSyncItem
                  key={step}
                  lane={idx}
                  whileHover={{ y: -3 }}
                  className="bg-white/5 text-slate-200 p-3.5 rounded-xl border border-white/10 flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff7700] shrink-0" />
                  <span>{step}</span>
                </LineSyncItem>
              ))}
            </LineSyncGroup>
          </div>
        </div>
      </ScrollSheet>

      {/* CTA */}
      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Ready to protect your DSP scorecard?
            </ScrollTextReveal>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.button
              onClick={openBookDemo}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => navigate('/services')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer"
            >
              All Services
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
