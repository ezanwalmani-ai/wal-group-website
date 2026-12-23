import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { MotionSection } from '../components/MotionSection';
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
  CheckCircle2,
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
  points: string[];
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Website Design & Development',
    path: '/website-design-development',
    icon: Monitor,
    category: 'Web & Digital',
    group: 'web',
    desc: 'Responsive business websites, custom portals, and SEO-ready builds with transparent one-time packages.',
    points: ['Mobile Responsive', 'SEO Optimized', 'Custom Portals', 'Fast Performance']
  },
  {
    title: 'DSP Dispatch Support Services',
    path: '/dsp-dispatch-support',
    icon: Headphones,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: '24×7×365 Cortex & Netradyne specialists handling real-time alerts, DVIC checks, and scorecard disputes.',
    points: ['Amazon Cortex', 'Netradyne Alerts', 'DVIC Oversight', '40–60% Fewer Violations']
  },
  {
    title: 'DSP Accounting & Payroll Services',
    path: '/dsp-accounting-payroll',
    icon: Calculator,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: 'Certified QBO and ADP/Paycom teams running weekly payroll, punch exception fixes, and Amazon invoice audits.',
    points: ['QBO ProAdvisors', 'ADP & Paycom', 'Invoice Validation', 'Weekly Payroll']
  },
  {
    title: 'DSP HR & Recruitment Services',
    path: '/dsp-hr-recruitment',
    icon: Users,
    category: 'Amazon DSP',
    group: 'dsp',
    desc: 'SmartRecruiters specialists with bilingual English/Spanish AI voicebots cutting hiring time and cost.',
    points: ['SmartRecruiters', 'Bilingual AI Voicebots', 'Fountain Migration', '30–40% Lower Cost']
  },
  {
    title: 'AFP Dispatch Support Services',
    path: '/afp-dispatch-support',
    icon: Truck,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Amazon Relay shift oversight, load booking, route gap resolution, and real-time ELD/HOS monitoring.',
    points: ['Amazon Relay', 'Live HOS Audits', 'Route Gap Fixes', 'On-Time Performance']
  },
  {
    title: 'AFP Accounting & TMS Management',
    path: '/afp-accounting-tms',
    icon: BarChart3,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Per-load P&L tracking, IFTA fuel tax filing, TMS management (Alvys, AscendTMS), and factoring coordination.',
    points: ['Per-Load P&L', 'IFTA Filing', 'Alvys & AscendTMS', 'Factoring Sync']
  },
  {
    title: 'Dedicated Lane Services',
    path: '/dedicated-lane-services',
    icon: MapPin,
    category: 'Amazon AFP',
    group: 'afp',
    desc: 'Complete load lifecycle execution using Amazon’s 12-Step POD workflow with continuous shift tracking.',
    points: ['12-Step POD', 'GPS & HOS Tracking', 'BOL Verification', 'Exception Handling']
  },
  {
    title: 'HR BPO Services',
    path: '/hr-bpo-services',
    icon: Users,
    category: 'BPO Services',
    group: 'bpo',
    desc: 'End-to-end HR operations including payroll, benefits admin, compliance reporting, and employee records.',
    points: ['Payroll & Tax', 'Benefits Admin', 'EEO-1 Compliance', 'HRIS Operations']
  },
  {
    title: 'Virtual Assistants',
    path: '/virtual-assistants',
    icon: Bot,
    category: 'BPO Services',
    group: 'bpo',
    desc: 'Dedicated remote specialists for inbox management, CRM maintenance, support tickets, and back-office admin.',
    points: ['Inbox & Calendar', 'Zendesk / Freshdesk', 'Data Entry', 'Flexible Coverage']
  },
  {
    title: 'Digital Marketing Operations',
    path: '/digital-marketing',
    icon: Globe,
    category: 'Web & Digital',
    group: 'web',
    desc: 'Full-funnel digital marketing covering B2B SEO, paid search & social ads, email campaigns, and CRM automation.',
    points: ['B2B SEO', 'Paid Search & Social', 'CRM Automation', 'Outcome-Based ROI']
  },
  {
    title: 'Procurement Operations Support',
    path: '/services/procurement-operations-support',
    icon: ClipboardList,
    category: 'Business Operations Support',
    group: 'bpo',
    desc: 'Helping businesses manage purchasing activities, supplier coordination, purchase orders and procurement administration through reliable outsourced support.',
    points: ['Purchase Orders', 'Supplier Sourcing', 'Vendor Management', 'Invoice Support']
  }
];

const FILTER_TABS: Array<{ id: ServiceFilter; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'dsp', label: 'Amazon DSP' },
  { id: 'afp', label: 'Amazon AFP' },
  { id: 'bpo', label: 'BPO' },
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
      {/* HERO SECTION */}
      <section className="relative bg-[#000000] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(255,119,0,0.08),transparent_65%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <p className="text-xs sm:text-sm font-bold text-[#ff7700] uppercase tracking-widest">
            Complete Operations Suite
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            Comprehensive Operational <span className="text-[#ff7700]">Solutions</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
            Explore specialized backend support, fleet operations, and web solutions designed for Amazon DSPs, AFPs, and growing businesses.
          </p>

          {/* Filter Tabs */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#ff7700] text-slate-950 border-[#ff7700] font-bold'
                      : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <MotionSection className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredServices.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.path}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="glass-panel p-6 sm:p-7 hover:border-[#ff7700]/50 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-white/5 text-[#ff7700] border border-white/10">
                        <Icon className="w-5 h-5 accent-icon" />
                      </div>
                      <span className="text-[11px] font-bold text-[#ff7700] bg-[#ff7700]/10 px-2.5 py-1 rounded-md border border-[#ff7700]/30">
                        {s.category}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="text-xl font-bold text-white">{s.title}</h2>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {s.points.map((pt) => (
                        <div key={pt} className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ff7700] shrink-0 accent-icon" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(s.path)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff7700] hover:underline cursor-pointer"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={openBookDemo}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Book Call</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </MotionSection>

      {/* CTA */}
      <MotionSection className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Need a Custom <span className="gold-text italic font-serif">Operations Package?</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            We tailor every team to your fleet size, shift coverage, and software stack.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
            <button
              type="button"
              onClick={openBookDemo}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book a Discovery Call</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/gig-projects')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              View Fixed-Scope Gig Projects
            </button>
          </div>
        </div>
      </MotionSection>
    </div>
  );
};
