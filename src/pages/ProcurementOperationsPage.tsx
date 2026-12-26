import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowDown, ArrowRight, Plus, Minus } from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { useBooking } from '../context/BookingContext';

import procurementHeroImg from '../assets/images/procurement_hero_twilight_1798224050771.jpg';
import procurementStudioImg from '../assets/images/procurement_studio_sourcing_1798224049492.jpg';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_AREAS = [
  {
    index: '01',
    title: 'Strategic Sourcing & Supplier Identification',
    summary:
      'Support informed sourcing decisions by researching qualified suppliers, organizing market options and structuring competitive inquiries.',
    bullets: [
      'Supplier research and market identification across target categories.',
      'Shortlisting vendors based on capability, reliability and business fit.',
      'Preparation and coordination of RFIs, RFQs and RFPs.',
      'Collection and structured organization of supplier quotations.',
      'Side-by-side comparison of pricing, lead times and commercial terms.',
      'Verification of basic supplier documentation and onboarding readiness.',
      'Ongoing market benchmarking to expand approved sourcing options.',
    ],
  },
  {
    index: '02',
    title: 'Cost Analysis & Purchasing Optimization',
    summary:
      'Bring clarity to purchasing spend so your team can identify inefficiencies, compare options and make better commercial decisions.',
    bullets: [
      'Category-wise and supplier-wise spend data organization.',
      'Price comparison analysis across historical and current quotations.',
      'Identification of duplicate purchases and consolidation opportunities.',
      'Total landed cost tracking including freight and handling considerations.',
      'Variance monitoring between quoted, ordered and invoiced amounts.',
      'Support for budget tracking and purchasing cost reviews.',
      'Preparation of cost-saving observation summaries for management.',
    ],
  },
  {
    index: '03',
    title: 'Supplier Relationship & Vendor Management',
    summary:
      'Maintain organized vendor records, clear communication channels and consistent follow-ups across your active supplier network.',
    bullets: [
      'Supplier onboarding coordination and master data maintenance.',
      'Collection and renewal tracking of vendor compliance documents.',
      'Centralized supplier database organization and status updates.',
      'Routine vendor communication for schedules, updates and clarifications.',
      'Tracking supplier responsiveness, delivery reliability and open issues.',
      'Coordination of corrective follow-ups on service or quality exceptions.',
      'Periodic vendor review preparation to support stronger partnerships.',
    ],
  },
  {
    index: '04',
    title: 'Procurement & Purchase Order Management',
    summary:
      'Keep daily purchasing moving through structured requisition handling, purchase order tracking and invoice coordination.',
    bullets: [
      'Review and processing of internal purchase requisitions.',
      'Purchase order creation, documentation and approval routing.',
      'Order confirmation tracking and delivery schedule coordination.',
      'Follow-ups with suppliers on backorders, revisions and delays.',
      'Three-way matching support across POs, receipts and supplier invoices.',
      'Resolution tracking for pricing, quantity or billing discrepancies.',
      'Organized recordkeeping of completed orders and open commitments.',
    ],
  },
  {
    index: '05',
    title: 'Global Procurement & Purchasing Coordination',
    summary:
      'Support cross-border sourcing and multi-region purchasing workflows with consistent communication and documentation tracking.',
    bullets: [
      'Coordination with domestic and international suppliers across time zones.',
      'Tracking international purchase orders and milestone updates.',
      'Organization of commercial invoices, packing lists and shipping records.',
      'Communication alignment between suppliers, logistics teams and buyers.',
      'Monitoring lead-time changes and cross-border delivery schedules.',
      'Support with multi-currency quotation comparisons and order logs.',
      'Escalation of transit delays or documentation gaps to management.',
    ],
  },
  {
    index: '06',
    title: 'Procurement Analytics & Business Reporting',
    summary:
      'Turn purchasing activity into clear, structured visibility so leadership can track performance and plan ahead with confidence.',
    bullets: [
      'Weekly and monthly purchase order status and open-order reports.',
      'Supplier-wise and category-wise spend breakdown summaries.',
      'On-time delivery and supplier fulfillment tracking dashboards.',
      'Requisition-to-PO cycle visibility and pending approval tracking.',
      'Budget utilization snapshots and recurring purchasing trend logs.',
      'Maintenance of clean, audit-ready procurement reporting spreadsheets.',
      'Executive summary packs tailored to agreed management reviews.',
    ],
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand Your Business',
    description:
      'We learn about your purchasing categories, supplier base, internal approval structure, operational priorities and existing procurement tools.',
  },
  {
    index: '02',
    title: 'Identify Opportunities',
    description:
      'We review current sourcing, ordering and vendor coordination workflows to highlight bottlenecks, gaps and practical areas for improvement.',
  },
  {
    index: '03',
    title: 'Establish the Workflow',
    description:
      'We define clear roles, communication channels, documentation standards, escalation paths and reporting schedules aligned with your team.',
  },
  {
    index: '04',
    title: 'Manage & Coordinate',
    description:
      'Our team handles agreed sourcing support, RFQ coordination, purchase order administration, vendor follow-ups and documentation tracking.',
  },
  {
    index: '05',
    title: 'Monitor & Improve',
    description:
      'We provide consistent operational reporting, track supplier performance and collaborate with your leadership team to refine purchasing efficiency over time.',
  },
];

const INDUSTRIES = [
  {
    index: '01',
    title: 'Logistics & Transportation Companies',
    description:
      'Fleet parts, maintenance supplies, fuel-related vendor administration and multi-location operational purchasing support.',
  },
  {
    index: '02',
    title: 'Warehousing & Distribution Businesses',
    description:
      'Packaging consumables, material handling supplies, reorder coordination and ongoing vendor follow-ups.',
  },
  {
    index: '03',
    title: 'Amazon DSP & AFP Businesses',
    description:
      'Uniforms, fleet accessories, safety gear, devices and recurring operational equipment procurement.',
  },
  {
    index: '04',
    title: 'IT & Technology Companies',
    description:
      'Laptops, workstations, peripherals, software vendor coordination and structured hardware quotation comparisons.',
  },
  {
    index: '05',
    title: 'Retail & E-commerce Businesses',
    description:
      'Store supplies, packaging materials, merchandise sourcing coordination and supplier fulfillment tracking.',
  },
  {
    index: '06',
    title: 'Small & Medium-Sized Businesses',
    description:
      'Everyday indirect purchasing, supplier onboarding, purchase order tracking and organized spend administration.',
  },
];

const ECOSYSTEM_GROUPS = [
  {
    category: 'SAP Ecosystem',
    tools: ['SAP Ariba', 'SAP S/4HANA Procurement', 'SAP MM'],
  },
  {
    category: 'Procurement Platforms',
    tools: ['Coupa', 'Oracle Procurement', 'Jaggaer', 'GEP SMART', 'Zycus'],
  },
  {
    category: 'Business & Analytics Tools',
    tools: ['Microsoft Excel', 'Power BI', 'SharePoint', 'ERP Reporting Tools'],
  },
  {
    category: 'Procurement Systems',
    tools: [
      'Purchase Order Management',
      'Vendor Portals',
      'RFQ & Sourcing Tools',
      'Contract & Document Repositories',
    ],
  },
];

const WHY_REASONS = [
  {
    title: '5+ Years of Operational Experience',
    description:
      'Hands-on experience supporting procurement, logistics and backend business operations.',
  },
  {
    title: '50+ Professionals',
    description:
      'A growing cross-functional team supporting diverse purchasing and administrative needs.',
  },
  {
    title: 'Structured Procurement Processes',
    description:
      'Clear workflows covering sourcing, approvals, purchase orders, documentation and reporting.',
  },
  {
    title: 'Flexible Engagement Models',
    description:
      'Support scaled around your purchasing volume, categories and internal team structure.',
  },
  {
    title: 'Connected Business Capabilities',
    description:
      'Seamless alignment with complementary accounting, logistics, recruitment and administrative functions.',
  },
  {
    title: 'Ongoing Operational Support',
    description:
      'Consistent day-to-day follow-through that keeps suppliers, orders and records moving reliably.',
  },
];

const PAGE_DESCRIPTION =
  'WAL GROUPS provides procurement and sourcing solutions including strategic sourcing support, supplier coordination, purchase order management, cost analysis and procurement reporting.';
const PAGE_KEYWORDS =
  'Procurement & Sourcing Solutions, Strategic Sourcing Support, Supplier Management, Purchase Order Management, Cost Analysis, Procurement Analytics, Global Procurement Support';

export const ProcurementOperationsPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const prefersReduced = useReducedMotion();

  const [activeArea, setActiveArea] = useState<number>(0);

  const heroRef = useRef<HTMLElement>(null);
  const studioPhotoRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);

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

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28, mass: 0.35 });
  const heroBgY = useTransform(smoothHeroScroll, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(smoothHeroScroll, [0, 1], [1.02, 1.1]);
  const heroTextY = useTransform(smoothHeroScroll, [0, 1], ['0%', '-10%']);
  const heroTextOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.35]);

  const { scrollYProgress: photoScroll } = useScroll({
    target: studioPhotoRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(photoScroll, [0, 1], ['-4%', '5%']);

  const { scrollYProgress: processScroll } = useScroll({
    target: processRef,
    offset: ['start 75%', 'end 55%'],
  });
  const processRailScale = useSpring(processScroll, { stiffness: 140, damping: 28, mass: 0.3 });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="font-sans bg-[#000000] text-slate-100">
      {/* 01 — HERO */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[90vh] flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 will-change-transform bg-[#0a0b0e]"
        >
          <img
            src={procurementHeroImg}
            alt="Minimalist twilight sourcing studio overlooking a misty blue-hour container port"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-56"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/92 via-[#000000]/74 to-[#000000]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/24 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-5xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">Procurement &amp; Sourcing Solutions</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                Smarter Sourcing. Stronger Supplier Networks.
              </RevealMask>
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">Better Business Decisions.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Every purchasing decision impacts your business — from operating costs and supplier
                reliability to delivery timelines and long-term growth.
              </p>
              <p className="text-slate-300 leading-relaxed">
                At WAL GROUPS, we help businesses streamline procurement operations through
                strategic sourcing support, supplier coordination, purchasing management and
                procurement administration.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Our focus is to improve purchasing visibility, strengthen supplier relationships and
                help businesses make informed procurement decisions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: MOTION_EASE }}
              className="pt-2"
            >
              <button
                type="button"
                onClick={openBookDemo}
                className="btn-glass group bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Discuss Your Procurement Requirements</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={() => scrollToSection('our-perspective')}
            className="group inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] rounded-sm py-1"
            aria-label="Scroll to Our Perspective"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] whitespace-nowrap">
              Scroll
            </span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center text-[#ff7700]"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>

          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400">
            Strategic Sourcing · Supply Operations
          </span>
        </div>
      </section>

      {/* 02 — OUR PERSPECTIVE (Sticky Editorial Split) */}
      <ScrollSheet className="z-[1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="our-perspective" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <p className="uppercase text-[#ff7700]">Our Perspective</p>
                <h2 className="text-white" style={{ textWrap: 'balance' }}>
                  <BaselineRow>
                    <BaselineSegment index={0} total={2}>
                      Procurement Is More Than Purchasing.
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">It&apos;s a Business Advantage.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={studioPhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[500px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={procurementStudioImg}
                  alt="Procurement strategist desk with curated material swatches and archival folders at dusk"
                  style={prefersReduced ? undefined : { y: photoY, scale: 1.08 }}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-12 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: MOTION_EASE }}
                className="text-xl sm:text-2xl font-light text-white leading-[1.45] tracking-[-0.015em] max-w-2xl"
              >
                Effective procurement helps businesses manage costs, improve supplier reliability,
                reduce purchasing inefficiencies and maintain operational continuity.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  At WAL GROUPS, we approach procurement as an important part of business
                  performance. We help organizations establish structured purchasing processes,
                  coordinate suppliers effectively and maintain clear visibility into every stage
                  of the sourcing lifecycle.
                </p>
                <p className="text-slate-200">
                  Whether supporting everyday operational buying or expanding your supplier network
                  across new markets, our team works behind the scenes so your business can move
                  faster with greater control and confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 03 — WHAT WE SUPPORT (Interactive Expandable Editorial Index) */}
      <ScrollSheet className="z-[2] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="what-we-support" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-4xl">
            <p className="uppercase text-[#ff7700]">What We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Business-Focused
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Procurement &amp; Sourcing Solutions</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <div className="border-t border-white/10">
            {SUPPORT_AREAS.map((area, idx) => {
              const isOpen = activeArea === idx;
              return (
                <div key={area.index} className="relative border-b border-white/10">
                  {isOpen && (
                    <motion.div
                      layoutId="procActiveBar"
                      transition={{ duration: 0.35, ease: MOTION_EASE }}
                      className="absolute top-[-1px] left-0 right-0 h-[1px] bg-[#ff7700] pointer-events-none"
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActiveArea(isOpen ? -1 : idx)}
                    className="w-full py-7 sm:py-8 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700]"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-12 min-w-0">
                      <span
                        className={`font-mono text-[10px] tracking-[0.26em] tabular-nums shrink-0 transition-colors ${
                          isOpen ? 'text-[#ff7700]' : 'text-slate-500'
                        }`}
                      >
                        {area.index}
                      </span>
                      <span
                        className={`font-sans text-xl sm:text-2xl lg:text-[26px] font-light tracking-[-0.02em] leading-snug transition-colors ${
                          isOpen ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {area.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 transition-colors ${
                        isOpen ? 'text-[#ff7700]' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${area.index}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="pb-9 pl-11 sm:pl-[74px] pr-2 sm:pr-8 space-y-6"
                      >
                        <p className="text-slate-200 max-w-2xl leading-relaxed">{area.summary}</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 pt-4 border-t border-white/10 max-w-4xl">
                          {area.bullets.map((bullet, bIdx) => (
                            <li
                              key={bullet}
                              className="flex items-baseline gap-3 text-sm text-slate-300 leading-relaxed"
                            >
                              <span className="font-mono text-[10px] text-[#ff7700] tabular-nums shrink-0">
                                0{bIdx + 1}
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollSheet>

      {/* 04 — HOW WAL GROUPS WORKS (Scroll-Scrubbed 5-Stage Process) */}
      <ScrollSheet className="z-[3] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="how-we-work" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <p className="uppercase text-[#ff7700]">How WAL GROUPS Works</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    A Structured Approach to
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Procurement Operations</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div ref={processRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
              <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-white/15" />
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? { scaleY: 1 } : { scaleY: processRailScale }}
                className="absolute left-0 top-2 bottom-2 w-px bg-[#ff7700] origin-top will-change-transform"
              />

              <div className="divide-y divide-white/10">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.04, ease: MOTION_EASE }}
                    className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-2 font-mono text-[10px] tracking-[0.28em] text-[#ff7700] tabular-nums">
                      {step.index}
                    </div>
                    <div className="sm:col-span-4 font-sans text-xl font-light text-white tracking-[-0.015em] leading-snug">
                      {step.title}
                    </div>
                    <p className="sm:col-span-6 text-slate-400 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 05 — WHO WE SUPPORT (Open 3×2 Hairline Grid) */}
      <ScrollSheet className="z-[4] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="who-we-support" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="space-y-4 max-w-3xl">
            <p className="uppercase text-[#ff7700]">Who We Support</p>
            <h2 className="text-white" style={{ textWrap: 'balance' }}>
              <BaselineRow>
                <BaselineSegment index={0} total={2}>
                  Procurement Solutions Across
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Different Industries</span>
                </BaselineSegment>
              </BaselineRow>
            </h2>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {INDUSTRIES.map((item, idx) => (
              <LineSyncItem
                key={item.index}
                lane={idx % 3}
                row={Math.floor(idx / 3)}
                className="pt-6 border-t border-white/10 hover:border-[#ff7700] transition-colors duration-300 space-y-3"
              >
                <span className="block font-mono text-[10px] tracking-[0.28em] text-[#ff7700] tabular-nums">
                  {item.index}
                </span>
                <h3 className="text-xl sm:text-2xl font-light text-white tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 06 — TECHNOLOGY ECOSYSTEM (Structured 4-Row Hairline Ledger) */}
      <ScrollSheet className="z-[5] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="technology-ecosystem" className="scroll-mt-24 max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="uppercase text-[#ff7700]">Technology Ecosystem</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Connected With the Tools That Support
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    Modern Procurement
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right pb-1">
              <p className="uppercase text-slate-400">Proven Ecosystem Fluency</p>
            </div>
          </div>

          <div className="border-y border-white/10 divide-y divide-white/10">
            {ECOSYSTEM_GROUPS.map((group) => (
              <div
                key={group.category}
                className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ff7700]">
                    {group.category}
                  </span>
                </div>
                <div className="lg:col-span-9 flex flex-wrap items-center gap-y-3 gap-x-6 sm:gap-x-8">
                  {group.tools.map((tool, tIdx) => (
                    <React.Fragment key={tool}>
                      <span className="font-sans text-lg sm:text-xl font-light text-white tracking-[-0.015em]">
                        {tool}
                      </span>
                      {tIdx < group.tools.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden sm:inline-block h-3.5 w-px bg-white/15"
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="italic text-slate-400 max-w-3xl">
            Platform support is delivered within client-authorized environments and existing
            software licenses, aligned with each organization&apos;s security policies, access
            controls and agreed scope of work.
          </p>
        </div>
      </ScrollSheet>

      {/* 07 — WHY WAL GROUPS? */}
      <ScrollSheet className="z-[6] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div id="why-wal-groups" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="uppercase text-[#ff7700]">Why WAL GROUPS?</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Your Procurement Function.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Supported by an Operational Partner.</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {WHY_REASONS.map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: MOTION_EASE }}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-1 font-mono text-[10px] tracking-[0.24em] text-[#ff7700] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="sm:col-span-5 text-base sm:text-lg font-medium text-white">
                    {reason.title}
                  </h3>
                  <p className="sm:col-span-6 text-slate-400 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 08 — CLOSING CTA */}
      <ScrollSheet className="z-[7] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-7">
          <p className="uppercase text-[#ff7700]">Procurement &amp; Sourcing Solutions</p>
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Make Procurement a Stronger
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Part of Your Business.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-slate-200">
              Whether you need dedicated sourcing research, structured purchase order coordination,
              vendor follow-ups or clearer spend reporting, WAL GROUPS helps bring discipline and
              consistency to your purchasing operations.
            </p>
            <p className="text-slate-400">
              Share your current procurement goals and let&apos;s explore how our team can support
              your business.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={openBookDemo}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Discuss Your Procurement Needs</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/20 transition-colors inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              <span>Contact Our Team</span>
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
