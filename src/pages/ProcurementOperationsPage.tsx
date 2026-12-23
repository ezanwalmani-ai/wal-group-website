import React, { useEffect } from 'react';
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
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              Business Operations Support
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              Procurement Operations Support
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-slate-200">
              Simplifying Purchasing. Supporting Your Business.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              We help businesses manage purchasing, supplier coordination and purchase orders so their teams can focus on daily operations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Our Services
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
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
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT WE DO */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#050505] border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
            What We Do
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Your Purchasing Operations, Supported by Our Team.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            WAL GROUPS helps businesses handle everyday procurement activities, from finding suppliers and comparing quotations to managing purchase orders and tracking deliveries.
          </p>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              Our Services
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How We Support Your Procurement Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUPPORT_SERVICES.map(({ icon: Icon, title, points }) => (
              <div
                key={title}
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: INDUSTRIES WE SUPPORT */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              Sectors
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Industries We Support
            </h2>
            <p className="text-sm text-slate-400">
              Our procurement support services can be adapted to different business requirements and purchasing needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-panel p-6 hover:border-[#ff7700]/45 transition-colors flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 text-[#ff7700] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 accent-icon" />
                </div>
                <h3 className="text-base font-bold text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW IT WORKS */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7700]">
              How It Works
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Simple. Structured. Reliable.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="pt-4 border-t border-white/15 space-y-2">
                <span className="text-xs font-bold text-[#ff7700] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CALL TO ACTION */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#050505]">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            Need Help Managing Your Purchasing Operations?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Let&apos;s discuss how WAL GROUPS can support your procurement requirements and day-to-day purchasing activities.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm px-8 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Talk to Our Team</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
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
      </section>
    </div>
  );
};
