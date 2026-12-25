import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';
import {
  Monitor,
  Headphones,
  Calculator,
  Users,
  Truck,
  BarChart3,
  MapPin,
  Bot,
  Globe,
  ArrowRight,
  Calendar,
  ClipboardList
} from 'lucide-react';

interface ServicesOverviewPageProps {
  navigate: (path: string) => void;
}

type ServiceFilter = 'all' | 'dsp' | 'afp' | 'bpo' | 'web';

interface ServiceItem {
  title: string;
  path: string;
  icon: React.ElementType;
  category: string;
  group: Exclude<ServiceFilter, 'all'>;
  desc: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'DSP Dispatch Support Services',
    path: '/dsp-dispatch-support',
    icon: Headphones,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: '24×7 Cortex & Netradyne specialists handling live alerts, DVIC checks, and scorecard disputes.'
  },
  {
    title: 'DSP Accounting & Payroll Services',
    path: '/dsp-accounting-payroll',
    icon: Calculator,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: 'Certified QBO and ADP/Paycom teams running weekly payroll, punch fixes, and invoice audits.'
  },
  {
    title: 'DSP HR & Recruitment Services',
    path: '/dsp-hr-recruitment',
    icon: Users,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: 'SmartRecruiters specialists with bilingual English/Spanish AI voicebots for driver hiring.'
  },
  {
    title: 'AFP Dispatch Support Services',
    path: '/afp-dispatch-support',
    icon: Truck,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Amazon Relay shift oversight, load booking, route gap resolution, and live ELD/HOS monitoring.'
  },
  {
    title: 'AFP Accounting & TMS Management',
    path: '/afp-accounting-tms',
    icon: BarChart3,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Per-load P&L tracking, IFTA filing, TMS administration (Alvys, AscendTMS), and factoring sync.'
  },
  {
    title: 'Dedicated Lane Services',
    path: '/dedicated-lane-services',
    icon: MapPin,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Full load lifecycle execution using the 12-Step POD workflow with continuous shift tracking.'
  },
  {
    title: 'HR BPO Services',
    path: '/hr-bpo-services',
    icon: Users,
    category: 'Business Operations',
    group: 'bpo',
    desc: 'End-to-end HR operations covering payroll, benefits admin, compliance, and employee records.'
  },
  {
    title: 'Virtual Assistants',
    path: '/virtual-assistants',
    icon: Bot,
    category: 'Business Operations',
    group: 'bpo',
    desc: 'Dedicated remote support for inbox management, CRM upkeep, ticketing, and back-office admin.'
  },
  {
    title: 'Procurement Operations Support',
    path: '/services/procurement-operations-support',
    icon: ClipboardList,
    category: 'Business Operations',
    group: 'bpo',
    desc: 'Purchase orders, supplier coordination, vendor administration, and procurement support.'
  },
  {
    title: 'Website Design & Development',
    path: '/website-design-development',
    icon: Monitor,
    category: 'Web & Digital',
    group: 'web',
    desc: 'Modern business websites, custom portals, and SEO-ready builds with clear one-time packages.'
  },
  {
    title: 'Digital Marketing Operations',
    path: '/digital-marketing',
    icon: Globe,
    category: 'Web & Digital',
    group: 'web',
    desc: 'Practical B2B SEO, paid search & social campaigns, email workflows, and CRM automation.'
  }
];

const FILTER_TABS: Array<{ id: ServiceFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'dsp', label: 'Amazon DSP' },
  { id: 'afp', label: 'Amazon AFP' },
  { id: 'bpo', label: 'Operations & BPO' },
  { id: 'web', label: 'Web & Digital' },
];

export const ServicesOverviewPage: React.FC<ServicesOverviewPageProps> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  const filteredServices = useMemo(() => {
    if (activeFilter === 'all') return SERVICES;
    return SERVICES.filter((s) => s.group === activeFilter);
  }, [activeFilter]);

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* HEADER */}
      <section className="bg-[#000000] text-white pt-16 sm:pt-20 pb-14 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="max-w-2xl space-y-3">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold text-[#ff7700] uppercase tracking-[0.2em]">
                Services
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              <RevealMask immediate delay={0.12} duration={0.68}>
                Focused Support for Every Part of Your{' '}
              </RevealMask>
              <RevealMask immediate delay={0.22} duration={0.68}>
                <span className="text-[#ff7700]">Operation</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-sm sm:text-base text-slate-400 leading-relaxed"
            >
              Choose a single specialized function or build a coordinated team behind your business.
            </motion.p>
          </div>

          {/* Minimal Sliding Underline Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: MOTION_EASE }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative pb-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#ff7700]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="serviceFilterUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7700] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MINIMAL HAIRLINE SERVICE DIRECTORY */}
      <ScrollSheet className="z-[1] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-white/10">
            {Array.from({ length: Math.ceil(filteredServices.length / 2) }, (_, rowIdx) => (
              <LineSyncGroup
                key={`${activeFilter}-${rowIdx}`}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0"
              >
                {filteredServices.slice(rowIdx * 2, rowIdx * 2 + 2).map((s, colIdx) => {
                  const Icon = s.icon;
                  return (
                    <LineSyncItem key={s.path} lane={colIdx} whileHover={{ x: 4 }}>
                      <button
                        type="button"
                        onClick={() => navigate(s.path)}
                        className="group w-full h-full py-7 border-b border-white/10 flex items-start justify-between gap-5 text-left transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          <Icon className="w-5 h-5 text-[#ff7700] accent-icon shrink-0 mt-1 transition-transform duration-300 group-hover:scale-110" />
                          <div className="space-y-1.5 min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                              {s.category}
                            </p>
                            <h2 className="text-lg font-bold text-white group-hover:text-[#ff7700] transition-colors leading-snug">
                              {s.title}
                            </h2>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                              {s.desc}
                            </p>
                          </div>
                        </div>

                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#ff7700] accent-icon shrink-0 mt-2 transition-all duration-300 group-hover:translate-x-1.5" />
                      </button>
                    </LineSyncItem>
                  );
                })}
              </LineSyncGroup>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* CTA */}
      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Not sure where to start?
            </ScrollTextReveal>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Tell us what your team handles today and we will shape a practical plan around your workflow.
          </p>
          <div className="pt-1 flex flex-col sm:flex-row justify-center items-center gap-3">
            <motion.button
              type="button"
              onClick={openBookDemo}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Discovery Call</span>
            </motion.button>
            <motion.button
              type="button"
              onClick={() => navigate('/gig-projects')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              Fixed-Scope Gig Projects
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};

