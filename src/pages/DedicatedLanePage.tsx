import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const STEPS = [
  { num: '01', title: 'Load Assignment & Confirmation', desc: 'Immediate acceptance, detail verification, and window confirmation.' },
  { num: '02', title: 'Driver Assignment', desc: 'Matching qualified driver, checking available HOS, and equipment fit.' },
  { num: '03', title: 'Pre-Trip Planning', desc: 'Optimal routing, fuel stops, weather monitoring, and document preparation.' },
  { num: '04', title: 'Pickup Appointment Management', desc: 'Shipper confirmation, arrival tracking, and proactive delay handling.' },
  { num: '05', title: 'In-Transit GPS Monitoring', desc: 'Real-time location tracking and schedule progress checks.' },
  { num: '06', title: 'ELD / HOS Compliance', desc: 'Continuous log monitoring and break/rest compliance.' },
  { num: '07', title: 'Delivery Appointment Coordination', desc: 'Receiver confirmation, ETA updates, and appointment locking.' },
  { num: '08', title: 'Proof of Delivery Collection', desc: 'Signature verification, damage checking, and delivery photo logs.' },
  { num: '09', title: 'Document Verification', desc: 'Checking paperwork completeness and driver correction follow-ups.' },
  { num: '10', title: 'Billing Documentation', desc: 'Packaging invoice with supporting BOLs and direct factor submission.' },
  { num: '11', title: 'Exception Management', desc: 'Fast resolution of chargeback or damage disputes.' },
  { num: '12', title: 'Performance Analysis', desc: 'On-time delivery scoring and weekly operational reporting.' },
];

export const DedicatedLanePage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup mode="split" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <LineSyncColumn role="anchor" className="lg:col-span-7 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
                Logistics Operations
              </span>
            </RevealMask>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              <RevealMask immediate delay={0.12} duration={0.7}>
                Dedicated Lane Services
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Complete oversight from pickup to final proof of delivery. Executing Amazon&apos;s 12-Step POD lifecycle with 100% shift visibility.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.3, ease: MOTION_EASE }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.button onClick={openBookDemo} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button onClick={() => navigate('/contact')} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-secondary px-6 py-3.5 text-sm font-semibold cursor-pointer">
                Schedule Process Review
              </motion.button>
            </motion.div>
          </LineSyncColumn>
          <LineSyncColumn role="glide" intensity={0.85} className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c"
              alt="Trucks on Highway Route Map Visualization"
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

      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <h2 className="text-3xl font-extrabold text-white">
              <ScrollTextReveal shiftY={38} tilt={1.8}>
                The 12-Step POD Management Process
              </ScrollTextReveal>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">Structured lifecycle management leaving zero steps to chance.</p>
          </div>

          <div className="space-y-6">
            {Array.from({ length: Math.ceil(STEPS.length / 3) }, (_, rowIdx) => (
              <LineSyncGroup
                key={rowIdx}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {STEPS.slice(rowIdx * 3, rowIdx * 3 + 3).map((st, colIdx) => (
                  <LineSyncItem
                    key={st.num}
                    lane={colIdx}
                    whileHover={{ y: -5 }}
                    className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-black text-[#ff7700]">{st.num}</span>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                  </LineSyncItem>
                ))}
              </LineSyncGroup>
            ))}
          </div>
        </div>
      </ScrollSheet>

      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Lock in clean PODs on every run.
            </ScrollTextReveal>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.button onClick={openBookDemo} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer">
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button onClick={() => navigate('/services')} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer">
              All Services
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
