import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Building2,
  ClipboardList,
  FileCheck2,
  Handshake,
  Laptop,
  Mail,
  Package,
  Phone,
  Search,
  Store,
  Truck,
  Warehouse,
} from 'lucide-react';
import procurementHeroImg from '../assets/images/procurement_hero_clean_1798032411233.jpg';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_SERVICES = [
  {
    icon: ClipboardList,
    title: 'Purchase Order Management',
    points: [
      'Purchase order creation and processing.',
      'PO tracking and follow-ups.',
      'Order confirmation and delivery coordination.',
    ],
  },
  {
    icon: Search,
    title: 'Supplier Sourcing',
    points: [
      'Supplier research and identification.',
      'RFQ coordination.',
      'Quotation collection and comparison.',
    ],
  },
  {
    icon: Handshake,
    title: 'Vendor Management',
    points: [
      'Supplier onboarding support.',
      'Vendor documentation.',
      'Supplier database management.',
      'Vendor communication and follow-ups.',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Invoice Support',
    points: [
      'Invoice collection and processing support.',
      'Purchase order and invoice matching.',
      'Invoice discrepancy tracking.',
      'Vendor payment follow-ups.',
    ],
  },
  {
    icon: BarChart3,
    title: 'Procurement Reporting',
    points: [
      'Purchase tracking reports.',
      'Supplier-wise spending reports.',
      'Budget tracking.',
      'Monthly procurement summaries.',
    ],
  },
  {
    icon: Boxes,
    title: 'Inventory Support',
    points: [
      'Stock level monitoring.',
      'Reorder coordination.',
      'Inventory data management.',
      'Material tracking.',
    ],
  },
];

const INDUSTRIES = [
  {
    icon: Truck,
    title: 'Trucking & Logistics',
    desc: 'Fleet supplies, vehicle parts, maintenance purchasing and supplier coordination.',
  },
  {
    icon: Package,
    title: 'Amazon DSP',
    desc: 'Fleet equipment, uniforms, technology and operational supplies.',
  },
  {
    icon: Warehouse,
    title: 'Warehousing',
    desc: 'Packaging materials, warehouse supplies, equipment and inventory coordination.',
  },
  {
    icon: Building2,
    title: 'Small & Medium-Sized Businesses',
    desc: 'Everyday purchasing, supplier management and procurement administration.',
  },
  {
    icon: Laptop,
    title: 'IT Companies',
    desc: 'Computers, laptops, IT hardware, accessories and technology sourcing support.',
  },
  {
    icon: Store,
    title: 'Retail',
    desc: 'Store supplies, merchandise purchasing and supplier coordination.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Understand Your Requirements',
    desc: 'We learn about your purchasing needs and existing processes.',
  },
  {
    num: '02',
    title: 'Set Up Your Workflow',
    desc: 'We establish responsibilities, approvals and communication channels.',
  },
  {
    num: '03',
    title: 'Manage Purchasing Activities',
    desc: 'Our team handles the agreed procurement tasks.',
  },
  {
    num: '04',
    title: 'Keep You Updated',
    desc: 'Receive regular updates and reports on purchasing activities.',
  },
];

const PAGE_DESCRIPTION =
  'WAL GROUPS provides outsourced procurement support, purchase order management, supplier coordination, sourcing assistance and purchasing administration for US businesses.';
const PAGE_KEYWORDS =
  'Procurement Operations Support, Procurement Outsourcing, Purchase Order Management, Supplier Management, Purchasing Support Services, Procurement Administration';

export const ProcurementOperationsPage: React.FC<Props> = ({ navigate }) => {
  useEffect(() => {
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute('content') || '';
    if (descTag) {
      descTag.setAttribute('content', PAGE_DESCRIPTION);
    }

    let keywordsTag = document.querySelector('meta[name="keywords"]');
    let createdKeywords = false;
    const prevKeywords = keywordsTag?.getAttribute('content') || '';
    if (!keywordsTag) {
      keywordsTag = document.createElement('meta');
      keywordsTag.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsTag);
      createdKeywords = true;
    }
    keywordsTag.setAttribute('content', PAGE_KEYWORDS);

    return () => {
      if (descTag) {
        descTag.setAttribute('content', prevDesc);
      }
      if (createdKeywords && keywordsTag?.parentNode) {
        keywordsTag.parentNode.removeChild(keywordsTag);
      } else if (keywordsTag) {
        keywordsTag.setAttribute('content', prevKeywords);
      }
    };
  }, []);

  return (
    <div className="font-sans bg-[#000000] text-slate-100">
      {/* SECTION 1: HERO */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
                Business Operations Support
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              <RevealMask immediate delay={0.12} duration={0.7}>
                Procurement Operations Support
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.2, ease: MOTION_EASE }}
              className="text-lg sm:text-xl font-semibold text-slate-200"
            >
              Simplifying Purchasing. Supporting Your Business.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.26, ease: MOTION_EASE }}
              className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl"
            >
              We help businesses manage purchasing, supplier coordination and purchase orders so their teams can focus on daily operations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.34, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <motion.button
                type="button"
                onClick={() => navigate('/contact')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => navigate('/services')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Our Services
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0.92, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: MOTION_EASE }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0c] aspect-[3/2]">
              <img
                src={procurementHeroImg}
                alt="Procurement operations specialists reviewing supplier folders and shipment boxes in a modern logistics office"
                width={1200}
                height={800}
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: WHAT WE DO */}
      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
            What We Do
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Your Purchasing Operations, Supported by Our Team.
            </ScrollTextReveal>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            WAL GROUPS helps businesses handle everyday procurement activities, from finding suppliers and comparing quotations to managing purchase orders and tracking deliveries.
          </p>
        </div>
      </ScrollSheet>

      {/* SECTION 3: OUR SERVICES */}
      <ScrollSheet className="z-[2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              <ScrollTextReveal shiftX={-12} shiftY={36} tilt={1.6}>
                How We Support Your Procurement Operations
              </ScrollTextReveal>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUPPORT_SERVICES.map(({ icon: Icon, title, points }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25), ease: MOTION_EASE }}
                className="glass-panel p-6 sm:p-7 hover:border-[#ff7700]/45 transition-colors flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 text-[#ff7700] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 accent-icon" />
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#ff7700] shrink-0 mt-2"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* SECTION 4: INDUSTRIES WE SUPPORT */}
      <ScrollSheet className="z-[3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              Sectors
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              <ScrollTextReveal shiftX={-12} shiftY={36} tilt={1.6}>
                Industries We Support
              </ScrollTextReveal>
            </h2>
            <p className="text-sm text-slate-400">
              Our procurement support services can be adapted to different business requirements and purchasing needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.52, delay: Math.min(idx * 0.05, 0.25), ease: MOTION_EASE }}
                className="glass-panel p-6 hover:border-[#ff7700]/45 transition-colors flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 text-[#ff7700] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 accent-icon" />
                </div>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* SECTION 5: HOW IT WORKS */}
      <ScrollSheet className="z-[4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              <ScrollTextReveal shiftX={-12} shiftY={36} tilt={1.6}>
                Simple. Structured. Reliable.
              </ScrollTextReveal>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: MOTION_EASE }}
                className="pt-4 border-t border-white/15 space-y-2"
              >
                <span className="text-xs font-bold text-[#ff7700] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSheet>

      {/* SECTION 6: FINAL CALL TO ACTION */}
      <ScrollSheet className="z-[5] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            <ScrollTextReveal shiftY={40} tilt={1.8}>
              Need Help Managing Your Purchasing Operations?
            </ScrollTextReveal>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Let&apos;s discuss how WAL GROUPS can support your procurement requirements and day-to-day purchasing activities.
          </p>
          <div className="pt-1">
            <motion.button
              type="button"
              onClick={() => navigate('/contact')}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-8 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-400">
            <a
              href="tel:+919481078663"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#ff7700]" />
              <span>+91 9481078663</span>
            </a>
            <a
              href="mailto:thewalgroupinfo@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#ff7700]" />
              <span>thewalgroupinfo@gmail.com</span>
            </a>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
