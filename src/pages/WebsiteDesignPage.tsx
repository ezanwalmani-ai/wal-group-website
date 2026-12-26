import React, { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import type { WebsitePackageInfo } from '../components/WebsiteProjectModal';

const WebsiteProjectModal = lazy(() =>
  import('../components/WebsiteProjectModal').then((m) => ({ default: m.WebsiteProjectModal }))
);

interface Props {
  navigate: (path: string) => void;
}

interface PortfolioItem {
  id: string;
  title: string;
  shortTitle?: string;
  sector: string;
  summary: string;
  label: string;
  url: string;
  image: string;
}

const PORTFOLIO_IMG_VERSION = 'v=2';

interface PackageItem {
  id: string;
  name: string;
  price: string;
  note: string;
  featured?: boolean;
  pages: string;
  delivery: string;
  revisions: string;
  renewal: string;
  features: string[];
  pdfUrl: string;
  pdfFilename: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ml-worldwide',
    title: 'M&L Worldwide Logistics',
    shortTitle: 'M&L',
    sector: 'Freight & Supply Chain',
    summary: 'Freight brokerage platform with shipment tracking lookup, lane quotes, and fleet overview.',
    label: 'Concept',
    url: 'https://m-l-worldwide-logistics.netlify.app',
    image: '/images/portfolio/ml-worldwide.webp',
  },
  {
    id: 'southdekalb',
    title: 'South DeKalb Towing',
    shortTitle: 'South DeKalb',
    sector: 'Towing & Roadside',
    summary: 'Mobile-first roadside dispatch site with one-tap calling, tow booking, and yard directions.',
    label: 'Concept',
    url: 'https://southdekalb.netlify.app',
    image: '/images/portfolio/southdekalb.webp',
  },
  {
    id: 'alpine-medical',
    title: 'Alpine Medical Services',
    shortTitle: 'Alpine',
    sector: 'Healthcare Logistics',
    summary: 'Regulated medical waste site with coverage details, compliance records, and dispatch contact.',
    label: 'Concept',
    url: 'https://alpine-medical-services.netlify.app',
    image: '/images/portfolio/alpine-medical.webp',
  },
  {
    id: 'abhijobs',
    title: 'Abhi Jobs',
    shortTitle: 'Abhi Jobs',
    sector: 'Staffing & Recruitment',
    summary: 'Dual-audience job portal with searchable listings, candidate applications, and employer intake.',
    label: 'Concept',
    url: 'https://abhijobs.netlify.app',
    image: '/images/portfolio/abhijobs.webp',
  },
  {
    id: 'wal-groups',
    title: 'Wal Group',
    shortTitle: 'Wal Group',
    sector: 'Operations & BPO',
    summary: 'Our own operations website showcasing DSP/AFP support, payroll, and client booking flows.',
    label: 'Live',
    url: 'https://thewalgroup.in',
    image: '/images/portfolio/wal-groups.webp',
  },
];

const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    name: 'Starter Website',
    price: '$399',
    note: 'one-time',
    pages: 'Up to 5 pages',
    delivery: '3–5 business days',
    revisions: '1 revision round',
    renewal: '$79/yr from year 2',
    features: [
      'Responsive custom design',
      'Contact form, WhatsApp & maps',
      'Basic SEO & SSL included',
      '1-year domain & hosting',
    ],
    pdfUrl: '/brochures/wal-groups-starter-website-brochure.pdf',
    pdfFilename: 'wal-groups-starter-website-brochure.pdf',
  },
  {
    id: 'business',
    name: 'Business Website',
    price: '$699',
    note: 'one-time',
    featured: true,
    pages: 'Up to 8 pages',
    delivery: '5–7 business days',
    revisions: '3 revision rounds',
    renewal: '$99/yr from year 2',
    features: [
      'Everything in Starter',
      'Enhanced SEO & Search Console',
      'Google Analytics & lead forms',
      'Reviews & FAQ sections',
    ],
    pdfUrl: '/brochures/wal-groups-business-website-brochure.pdf',
    pdfFilename: 'wal-groups-business-website-brochure.pdf',
  },
  {
    id: 'growth',
    name: 'Growth Website',
    price: '$999',
    note: 'one-time',
    pages: 'Up to 12 pages',
    delivery: '7–10 business days',
    revisions: 'Unlimited in dev*',
    renewal: '$129/yr from year 2',
    features: [
      'Everything in Business',
      'Local SEO & schema markup',
      'Multi-step quote & booking forms',
      'Blog & conversion tracking',
    ],
    pdfUrl: '/brochures/wal-groups-growth-website-brochure.pdf',
    pdfFilename: 'wal-groups-growth-website-brochure.pdf',
  },
  {
    id: 'custom',
    name: 'Custom Website',
    price: '$1,499+',
    note: 'starting from',
    pages: 'Custom scope',
    delivery: '10–15+ business days',
    revisions: 'Unlimited in scope',
    renewal: '$149+/yr from year 2',
    features: [
      'Bespoke multi-location build',
      'Client portals & login systems',
      'CRM, API & payment workflows',
      'Custom dashboards & databases',
    ],
    pdfUrl: '/brochures/wal-groups-custom-website-brochure.pdf',
    pdfFilename: 'wal-groups-custom-website-brochure.pdf',
  },
];

const COMPARISON_ROWS = [
  { label: 'Pages', values: ['Up to 5', 'Up to 8', 'Up to 12', 'Custom'] },
  { label: 'Delivery', values: ['3–5 days', '5–7 days', '7–10 days', '10–15+ days'] },
  { label: 'Revisions', values: ['1 round', '3 rounds', 'Unlimited*', 'Unlimited in scope'] },
  { label: 'SEO Setup', values: ['Basic', 'Enhanced', 'Local + Schema', 'Custom'] },
  { label: 'Analytics & Console', values: ['—', 'Included', 'Included + Funnels', 'Custom'] },
  { label: 'Year 1 Domain & Hosting', values: ['Included', 'Included', 'Included', 'Custom'] },
  { label: 'Year 2+ Hosting', values: ['$79/yr', '$99/yr', '$129/yr', '$149+/yr'] },
  { label: 'Post-Launch Support', values: ['30 days', '30 days', '30 days', 'Tailored'] },
];

const PROCESS_STEPS = [
  { num: '01', title: 'Discover', desc: 'Confirm goals, pages, services, and quote flow.' },
  { num: '02', title: 'Design & Build', desc: 'Create responsive layouts and core functionality.' },
  { num: '03', title: 'Review & Test', desc: 'Check mobile usability, forms, speed, and SEO.' },
  { num: '04', title: 'Launch & Support', desc: 'Connect your domain and provide 30 days support.' },
];

const FAQS = [
  {
    q: 'What is included in the starting price?',
    a: 'All standard packages include responsive design, contact forms, SSL security, 1-year domain registration, first-year hosting, and 30 days of post-launch support.',
  },
  {
    q: 'How long does a website take to launch?',
    a: 'Starter takes 3–5 business days, Business 5–7 days, Growth 7–10 days, and Custom projects 10–15+ business days depending on scope and feedback speed.',
  },
  {
    q: 'Will I own my website and domain?',
    a: 'Yes. Once final payment is complete, you receive full ownership and access to your website, assets, and domain.',
  },
  {
    q: 'Can I use my existing domain?',
    a: 'Yes. We can connect your existing domain to your new website at no extra cost.',
  },
  {
    q: 'Do you guarantee Google rankings?',
    a: 'No. We build clean SEO foundations (meta tags, speed, structure, and local schema where included), but rankings depend on competition and ongoing authority.',
  },
];

export const WebsiteDesignPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const [activePortfolioId, setActivePortfolioId] = useState<string>('ml-worldwide');
  const [showComparison, setShowComparison] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Lazy project enquiry modal state
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [projectModalPackage, setProjectModalPackage] =
    useState<WebsitePackageInfo | null>(null);

  const activeShowcase =
    PORTFOLIO_ITEMS.find((item) => item.id === activePortfolioId) || PORTFOLIO_ITEMS[0];

  const openProjectForm = (pkg?: PackageItem) => {
    const selected = pkg || PACKAGES[1];
    setProjectModalPackage({
      id: selected.id,
      name: selected.name,
      price: selected.price.includes('$1,499') ? 'Starting at $1,499+' : selected.price,
      delivery: selected.delivery,
      pages: selected.pages,
      badge: selected.featured ? 'MOST POPULAR' : undefined,
    });
    setIsProjectModalOpen(true);
  };

  return (
    <div className="bg-[#000000] text-slate-100 font-sans">
      {/* 1. FOCUSED HERO */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-b border-white/10">
        <LineSyncGroup mode="split" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <LineSyncColumn role="anchor" className="lg:col-span-5 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-semibold text-[#ff7700] tracking-widest uppercase">
                CUSTOM BUILT · TAILORED TO YOUR SECTOR
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
              <RevealMask immediate delay={0.12} duration={0.7}>
                Websites Engineered for Specific Business Requirements
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.24, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Fast, mobile-ready websites for logistics fleets and growing service businesses — with domain, hosting, and SSL included for year one.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.32, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.button
                type="button"
                onClick={() => openProjectForm()}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
              <motion.button
                type="button"
                onClick={openBookDemo}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>Schedule a Meeting</span>
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38, ease: MOTION_EASE }}
              className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400"
            >
              <a
                href="/brochures/wal-groups-website-services-brochure-2026.pdf?download=1"
                download="wal-groups-website-services-brochure-2026.pdf"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#ff7700] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Master Brochure (PDF)</span>
              </a>
              <span aria-hidden="true">·</span>
              <span>Starting at $399</span>
              <span aria-hidden="true">·</span>
              <span>3–15 day delivery</span>
            </motion.div>
          </LineSyncColumn>

          {/* Right: Clean interactive site preview */}
          <LineSyncColumn role="glide" intensity={0.8} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0.9, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: MOTION_EASE }}
              className="space-y-3"
            >
            <a
              href={activeShowcase.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-white/15 bg-[#0a0a0a] aspect-video group shadow-2xl shadow-black/60"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activeShowcase.id}
                  src={`${activeShowcase.image}?${PORTFOLIO_IMG_VERSION}`}
                  srcSet={`/images/portfolio/${activeShowcase.id}-1200.webp?${PORTFOLIO_IMG_VERSION} 1200w, /images/portfolio/${activeShowcase.id}.webp?${PORTFOLIO_IMG_VERSION} 1440w`}
                  sizes="(max-width: 1024px) 100vw, 720px"
                  alt={activeShowcase.title}
                  width={1440}
                  height={810}
                  decoding="async"
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2, scale: 0.99 }}
                  transition={{ duration: 0.34, ease: MOTION_EASE }}
                  className="w-full h-full object-contain bg-[#0a0a0a] transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </AnimatePresence>
            </a>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                {PORTFOLIO_ITEMS.slice(0, 4).map((item) => {
                  const isActive = item.id === activeShowcase.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePortfolioId(item.id)}
                      className={`relative pb-1 transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.shortTitle || item.title}
                      {isActive && (
                        <motion.span
                          layoutId="portfolioTabUnderline"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#ff7700] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <a
                href={activeShowcase.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#ff7700] hover:text-[#ff944d] whitespace-nowrap"
              >
                <span>Live site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            </motion.div>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. SELECTED WORK */}
      <ScrollSheet id="portfolio" className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              <BaselineRow>
                <BaselineSegment index={0} total={2}>Recent</BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>Work</BaselineSegment>
              </BaselineRow>
            </h2>
            <p className="text-sm text-slate-400">
              Live and concept builds across freight, roadside towing, healthcare, staffing, and operations.
            </p>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <LineSyncItem
                key={item.id}
                lane={idx % 3}
                row={Math.floor(idx / 3)}
                whileHover={{ y: -5 }}
                className="group space-y-3"
              >
                <article className="space-y-3">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0f] aspect-video"
                >
                  <img
                    src={`/images/portfolio/${item.id}-1200.webp?${PORTFOLIO_IMG_VERSION}`}
                    srcSet={`/images/portfolio/${item.id}-800.webp?${PORTFOLIO_IMG_VERSION} 800w, /images/portfolio/${item.id}-1200.webp?${PORTFOLIO_IMG_VERSION} 1200w, /images/portfolio/${item.id}.webp?${PORTFOLIO_IMG_VERSION} 1440w`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 440px"
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={810}
                    className="w-full h-full object-contain bg-[#0d0d0f] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{item.sector}</span>
                    <span>{item.label}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title}`}
                      className="text-slate-400 hover:text-[#ff7700] transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                </article>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 3. PACKAGES & PRICING */}
      <ScrollSheet id="packages" className="z-[2] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>Transparent</BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>Packages</BaselineSegment>
                </BaselineRow>
              </h2>
              <p className="text-sm text-slate-400">
                One-time build fees with domain, hosting, and SSL included for year one.
              </p>
            </div>
            <p className="text-xs text-slate-400 whitespace-nowrap">
              50% Deposit / 50% On Approval
            </p>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <LineSyncItem
                key={pkg.id}
                lane={idx}
                whileHover={{ y: -6 }}
                className={`p-6 rounded-xl border flex flex-col justify-between gap-6 ${
                  pkg.featured
                    ? 'bg-[#0e0b08] border-[#ff7700]/60'
                    : 'bg-[#0a0a0c] border-white/10'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{pkg.name}</h3>
                      {pkg.featured && (
                        <span className="text-[11px] font-semibold text-[#ff7700]">
                          Most popular
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-3xl font-extrabold text-white tabular-nums">
                        {pkg.price}
                      </span>
                      <span className="text-xs text-slate-400">{pkg.note}</span>
                    </div>
                    <p className="text-xs text-slate-400 pt-1">
                      {pkg.pages} · {pkg.delivery}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="leading-snug">
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-white/10">
                  <motion.button
                    type="button"
                    onClick={() => openProjectForm(pkg)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      pkg.featured
                        ? 'btn-glass bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white/60'
                        : 'bg-white/10 hover:bg-white/15 text-white'
                    }`}
                  >
                    Choose {pkg.name.replace(' Website', '')}
                  </motion.button>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{pkg.renewal}</span>
                    <a
                      href={`${pkg.pdfUrl}?download=1`}
                      download={pkg.pdfFilename}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-[#ff7700] transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3 h-3" />
                      <span>PDF specs</span>
                    </a>
                  </div>
                </div>
              </LineSyncItem>
            ))}
          </LineSyncGroup>

          {/* Collapsible Detailed Package Comparison */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Detailed Package Comparison</span>
              {showComparison ? (
                <ChevronUp className="w-4 h-4 text-[#ff7700]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#ff7700]" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {showComparison && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.36, ease: MOTION_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 overflow-x-auto border border-white/10 rounded-xl bg-[#0a0a0c]">
                    <table className="w-full text-left text-xs sm:text-sm min-w-[640px]">
                      <thead className="border-b border-white/10 text-slate-300">
                        <tr>
                          <th className="py-3.5 px-4 font-medium">Feature</th>
                          {PACKAGES.map((pkg) => (
                            <th key={pkg.id} className="py-3.5 px-4 font-semibold text-white">
                              {pkg.name.replace(' Website', '')} ({pkg.price})
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300">
                        {COMPARISON_ROWS.map((row) => (
                          <tr key={row.label}>
                            <td className="py-3 px-4 text-slate-400">{row.label}</td>
                            {row.values.map((val, i) => (
                              <td key={`${row.label}-${i}`} className="py-3 px-4 tabular-nums">
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </ScrollSheet>

      {/* 4. PROCESS (4 concise steps) */}
      <ScrollSheet className="z-[3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            <BaselineRow>
              <BaselineSegment index={0} total={3}>How</BaselineSegment>{' '}
              <BaselineSegment index={1} total={3}>It</BaselineSegment>{' '}
              <BaselineSegment index={2} total={3}>Works</BaselineSegment>
            </BaselineRow>
          </h2>
          <LineSyncGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <LineSyncItem
                key={step.num}
                lane={idx}
                className="pt-4 border-t border-white/15 space-y-2"
              >
                <span className="text-xs font-semibold text-[#ff7700] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </LineSyncItem>
            ))}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 5. ESSENTIAL FAQS */}
      <ScrollSheet className="z-[4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            <BaselineRow>
              <BaselineSegment index={0} total={2}>Common</BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>Questions</BaselineSegment>
            </BaselineRow>
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-medium text-white group-hover:text-[#ff7700] transition-colors">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#ff7700] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollSheet>

      {/* 6. CLEAN FINAL CTA */}
      <ScrollSheet className="z-[5] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            <BaselineRow>
              <BaselineSegment index={0} total={3}>Ready to</BaselineSegment>{' '}
              <BaselineSegment index={1} total={3}>build your</BaselineSegment>{' '}
              <BaselineSegment index={2} total={3}>website?</BaselineSegment>
            </BaselineRow>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Share your requirements or schedule a quick call to confirm scope and timeline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <motion.button
              type="button"
              onClick={() => openProjectForm()}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.a
              href="https://wa.me/919481078663?text=Hello%20Wal%20Group%20Team%2C%20I%20am%20interested%20in%20a%20website%20design%20and%20development%20package."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 transition-colors inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </motion.a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-xs sm:text-sm text-slate-400">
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
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hover:text-[#ff7700] transition-colors cursor-pointer"
            >
              Contact page
            </button>
          </div>
        </div>
      </ScrollSheet>

      {/* Lazy-loaded Project Modal */}
      {isProjectModalOpen && (
        <Suspense fallback={null}>
          <WebsiteProjectModal
            isOpen={isProjectModalOpen}
            onClose={() => setIsProjectModalOpen(false)}
            selectedPackage={projectModalPackage}
          />
        </Suspense>
      )}
    </div>
  );
};
