import React from 'react';
import { motion } from 'motion/react';
import { Calculator, DollarSign, FileText, Calendar, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const SERVICES = [
  { icon: Calculator, title: 'Bookkeeping & Closures', desc: 'Daily transaction categorization, bank reconciliations, monthly P&L, and balance sheet preparation.' },
  { icon: FileText, title: 'Timecard & Punch Audits', desc: 'Cross-referencing delivery logs to fix missing punches, overtime errors, and schedule discrepancies.' },
  { icon: DollarSign, title: 'Amazon Invoice Audits', desc: 'Weekly validation of route counts against Amazon invoices to identify short payments and submit disputes.' },
  { icon: Calendar, title: 'Weekly Payroll Processing', desc: 'ADP/Paycom workflow execution ensuring drivers receive 100% accurate pay, every single week.' },
];

const CALENDAR = [
  { day: 'Mon', task: 'Collect Time Logs' },
  { day: 'Tue', task: 'Validate Routes & Exceptions' },
  { day: 'Wed', task: 'Preliminary Calculations' },
  { day: 'Thu', task: 'Management Approval' },
  { day: 'Fri', task: 'Direct Deposit Execution' },
];

export const DspAccountingPage: React.FC<Props> = ({ navigate }) => {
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
                DSP Accounting &amp; Payroll Services
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Certified QBO and ADP/Paycom specialists ensuring financial accuracy and driver satisfaction with timely, audit-ready bookkeeping and weekly payroll execution.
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
                Talk to Accounting Team
              </motion.button>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
              alt="QuickBooks Accounting and Financial Analysis"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: MOTION_EASE }}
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
                Weekly Payroll Calendar Workflow
              </ScrollTextReveal>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs sm:text-sm">
              {CALENDAR.map((item, idx) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: MOTION_EASE }}
                  className="bg-white/5 p-4 rounded-xl border border-white/10"
                >
                  <div className="font-extrabold text-[#ff7700] mb-1">{item.day}</div>
                  <div className="text-slate-300">{item.task}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollSheet>

      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Stop losing margin to payroll &amp; invoice errors.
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
