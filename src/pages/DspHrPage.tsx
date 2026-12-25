import React from 'react';
import { motion } from 'motion/react';
import { Users, Bot, Database, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const FEATURES = [
  { icon: Bot, title: 'Bilingual AI Voicebots', desc: '24×7 candidate outreach in Spanish and English. Automated screening and interview scheduling keep your roster full.' },
  { icon: Database, title: 'Fountain to SmartRecruiters', desc: '4-week structured migration from Fountain to SmartRecruiters with zero candidate data loss and $50K+ potential annual savings.' },
  { icon: Users, title: 'Amazon Audit Compliance', desc: 'Full audit trail for driver files, background checks, drug test tracking, and Amazon onboarding verification.' },
];

export const DspHrPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
                Amazon DSP Operations
              </span>
            </RevealMask>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              <RevealMask immediate delay={0.12} duration={0.7}>
                DSP HR &amp; Recruitment Services
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Certified SmartRecruiters specialists with bilingual English and Spanish AI voicebots handling 24×7 driver screening, outreach, and onboarding.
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
                Speak with HR Specialists
              </motion.button>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
              alt="AI Recruitment Interface and Driver Candidate Screening"
              containerClassName="rounded-2xl overflow-hidden border border-white/10"
              className="w-full h-auto object-cover"
              width={800}
              height={550}
              entranceAnimation="scaleUp"
              hoverEffect="zoom"
              priority={true}
            />
          </div>
        </div>
      </section>

      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: MOTION_EASE }}
                className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-3"
              >
                <Icon className="w-7 h-7 text-[#ff7700] accent-icon" />
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="service-card glass-panel rounded-2xl p-7 sm:p-8 border border-white/10 space-y-5">
            <h3 className="text-xl font-bold text-white">
              <ScrollTextReveal shiftY={30} tilt={1.4}>
                Quantifiable Cost Reduction Metrics
              </ScrollTextReveal>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} whileHover={{ y: -3 }} transition={{ duration: 0.5, ease: MOTION_EASE }} className="p-5 bg-white/5 rounded-xl border border-white/10">
                <div className="text-xs text-slate-400 uppercase font-semibold">Traditional Cost Per Hire</div>
                <div className="text-2xl font-extrabold text-white mt-1">$800 – $1,200</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} whileHover={{ y: -3 }} transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }} className="p-5 bg-white/5 rounded-xl border border-emerald-500/30">
                <div className="text-xs text-emerald-400 uppercase font-bold">Wal Group Cost Per Hire</div>
                <div className="text-2xl font-extrabold text-emerald-400 mt-1">$500 – $700</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} whileHover={{ y: -3 }} transition={{ duration: 0.5, delay: 0.12, ease: MOTION_EASE }} className="p-5 bg-white/5 rounded-xl border border-[#ff7700]/30">
                <div className="text-xs text-[#ff7700] uppercase font-bold">Annual Savings (100 Hires)</div>
                <div className="text-2xl font-extrabold text-[#ff7700] mt-1">$30,000 – $50,000</div>
              </motion.div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Build a full driver bench faster.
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
