import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Quote,
  X,
} from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { LineSyncGroup, LineSyncItem, LineSyncColumn } from '../components/LineSyncGrid';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import storyTruckingImg from '../assets/images/story_trucking_fleet_1798213585800.jpg';
import storyRecruitmentImg from '../assets/images/story_recruitment_team_1798213585851.jpg';
import storyDspImg from '../assets/images/story_dsp_delivery_1798213587254.jpg';
import storyPayrollImg from '../assets/images/story_backoffice_payroll_1798213587180.jpg';
import storyWebImg from '../assets/images/story_web_platform_1798213584251.jpg';

interface Props {
  navigate: (path: string) => void;
}

interface CaseStudy {
  id: string;
  number: string;
  category: string;
  filterLabel: string;
  title: string;
  personName: string;
  personRole: string;
  challenge: string;
  approach: string;
  outcome: string;
  quote?: string;
  image: string;
  imageAlt: string;
}

/** Editable client case studies — ready to swap with verified engagements as approved */
const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'trucking-logistics',
    number: '01',
    category: 'Trucking & Logistics',
    filterLabel: 'Trucking',
    title: 'Growing a Fleet Without Growing the Chaos.',
    personName: 'Andrew M.',
    personRole: 'Fleet Operations Manager',
    challenge:
      'As the fleet expanded, Andrew found himself spending more time coordinating drivers, managing dispatch updates, and handling administrative tasks than actually growing the business.',
    approach:
      'We supported daily dispatch coordination, driver communication, operational monitoring, and backend administrative workflows.',
    outcome:
      'Andrew gained a more structured operational process, better visibility into daily activities, and more time to focus on fleet growth.',
    quote:
      'I needed a team that understood trucking operations, not another vendor to manage. Having dedicated backend support changed how we approached our daily operations.',
    image: storyTruckingImg,
    imageAlt: 'Row of commercial semi-trucks parked at a freight distribution yard at dusk',
  },
  {
    id: 'recruitment-staffing',
    number: '02',
    category: 'Recruitment & Staffing',
    filterLabel: 'Recruitment',
    title: 'Building the Right Team at the Right Time.',
    personName: 'Michael R.',
    personRole: 'HR & Recruitment Manager',
    challenge:
      'Finding reliable drivers and operational employees was becoming increasingly difficult. Recruitment activities were consuming valuable management time, while onboarding and candidate follow-ups needed constant attention.',
    approach:
      'We supported candidate sourcing, recruitment coordination, interview scheduling, follow-ups, and onboarding administration.',
    outcome:
      'A more organized recruitment pipeline, improved candidate coordination, and a smoother hiring workflow.',
    quote:
      'Having support throughout the recruitment process helped us bring more structure to our hiring activities.',
    image: storyRecruitmentImg,
    imageAlt: 'Recruitment specialists interviewing a candidate in a modern sunlit meeting room',
  },
  {
    id: 'amazon-dsp-operations',
    number: '03',
    category: 'Amazon DSP Operations',
    filterLabel: 'Amazon DSP',
    title: 'Making Every Operational Detail Count.',
    personName: 'David K.',
    personRole: 'Delivery Operations Manager',
    challenge:
      'Managing a delivery operation meant balancing driver attendance, route coordination, performance monitoring, timecards, and compliance requirements. Small administrative gaps could create bigger operational problems.',
    approach:
      'We provided backend operational assistance, including Cortex workflow support, driver coordination, timecard audits, and administrative monitoring.',
    outcome:
      'More consistent administrative processes, improved operational visibility, and better-organized day-to-day workflows.',
    quote:
      'The biggest difference was having a dedicated team paying attention to the details that keep our operation running.',
    image: storyDspImg,
    imageAlt: 'Unbranded white cargo delivery vans outside warehouse loading bays at sunrise',
  },
  {
    id: 'back-office-payroll',
    number: '04',
    category: 'Back-Office & Payroll',
    filterLabel: 'Payroll',
    title: 'Less Administrative Pressure. More Room to Grow.',
    personName: 'James T.',
    personRole: 'Business Owner',
    challenge:
      'Managing payroll records, employee timekeeping, accounting coordination, and administrative responsibilities was taking attention away from important business decisions.',
    approach:
      'We supported back-office workflows through QuickBooks coordination, payroll administration support, employee timekeeping, and routine reporting.',
    outcome:
      'A more organized administrative structure and more time for leadership to concentrate on customers, operations, and business development.',
    quote:
      'I wanted to spend more time running my business and less time chasing paperwork. Having backend support made that possible.',
    image: storyPayrollImg,
    imageAlt: 'Finance and payroll specialist working at a modern walnut desk',
  },
  {
    id: 'web-development-digital',
    number: '05',
    category: 'Web Development & Digital Solutions',
    filterLabel: 'Web & Digital',
    title: 'Turning a Business Idea Into a Digital Platform.',
    personName: 'Ezhan W.',
    personRole: 'Director, ABHI JOBS',
    challenge:
      'ABHI JOBS wanted to establish a professional digital presence and build a platform that could connect job seekers with recruitment opportunities. They needed more than a basic website; they needed a structured digital experience that could support their business vision.',
    approach:
      'WAL GROUPS supported the website development and digital setup, helping transform the business concept into a functional online platform with a professional interface, structured pages, and user-focused features.',
    outcome:
      'ABHI JOBS established its digital presence with a dedicated website designed to support its recruitment activities, communicate its services, and create a foundation for future growth.',
    image: storyWebImg,
    imageAlt: 'Minimalist web development workstation displaying a dark and amber wireframe interface',
  },
];

const FILTER_OPTIONS = ['All', ...CASE_STUDIES.map((s) => s.filterLabel)];

interface CardProps {
  study: CaseStudy;
  onOpen: (study: CaseStudy) => void;
}

const StoryCard: React.FC<CardProps> = ({ study, onOpen }) => (
  <article className="group h-full flex flex-col border-t border-white/15 pt-6 gap-6">
    {/* Image */}
    <button
      type="button"
      onClick={() => onOpen(study)}
      className="block w-full overflow-hidden rounded-2xl border border-white/10 aspect-[4/3] bg-[#0a0a0c] cursor-pointer text-left"
      aria-label={`Read full story: ${study.title}`}
    >
      <img
        src={study.image}
        alt={study.imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        width={1200}
        height={900}
        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </button>

    {/* Meta + Title */}
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.14em]">
        <span className="text-[#ff7700]">{study.category}</span>
        <span className="text-slate-400 tabular-nums">{study.number}</span>
      </div>
      <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
        {study.title}
      </h2>
      <p className="text-xs sm:text-sm font-medium text-slate-400">
        {study.personName} — {study.personRole}
      </p>
    </div>

    {/* Challenge / Approach / Outcome */}
    <div className="divide-y divide-white/10 border-y border-white/10 text-sm flex-1">
      <div className="py-3.5 space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
          The Challenge
        </p>
        <p className="text-slate-300 leading-relaxed">{study.challenge}</p>
      </div>
      <div className="py-3.5 space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
          The WAL GROUPS Approach
        </p>
        <p className="text-slate-300 leading-relaxed">{study.approach}</p>
      </div>
      <div className="py-3.5 space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
          The Outcome
        </p>
        <p className="text-slate-300 leading-relaxed">{study.outcome}</p>
      </div>
    </div>

    {/* Quote (where appropriate) */}
    {study.quote && (
      <blockquote className="text-sm italic text-slate-200 leading-relaxed pl-4 border-l-2 border-[#ff7700]/70">
        &ldquo;{study.quote}&rdquo;
      </blockquote>
    )}

    {/* Footer action */}
    <div className="mt-auto pt-1 flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={() => onOpen(study)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer group/btn"
      >
        <span>Read Full Story</span>
        <ArrowRight className="w-4 h-4 accent-icon transition-transform group-hover/btn:translate-x-1" />
      </button>
    </div>
  </article>
);

export const SuccessStoriesPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [isLightMode, setIsLightMode] = useState<boolean>(
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
  );

  // Keep modal theme synchronized with html.light Day Mode toggle
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard Escape + body scroll lock while reading a story
  useEffect(() => {
    if (!selectedStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStudy(null);
      if (e.key === 'ArrowRight') {
        const idx = CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id);
        setSelectedStudy(CASE_STUDIES[(idx + 1) % CASE_STUDIES.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id);
        setSelectedStudy(CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedStudy]);

  const filteredStories =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.filterLabel === activeFilter);

  const selectedIndex = selectedStudy
    ? CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id)
    : -1;

  const featuredFifth = CASE_STUDIES[4];

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      {/* 1. EDITORIAL HERO */}
      <section className="bg-[#000000] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-8 space-y-5">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7700]">
                CLIENT SUCCESS STORIES
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06] text-balance">
              <RevealMask immediate delay={0.1} duration={0.7}>
                SUCCESS BUILT
              </RevealMask>{' '}
              <RevealMask immediate delay={0.2} duration={0.72}>
                <span className="text-[#ff7700]">TOGETHER.</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Behind every growing business is a team that keeps everything moving. Discover how
              WAL GROUPS helps businesses build stronger, more efficient operations.
            </motion.p>
          </LineSyncColumn>

          <LineSyncColumn
            role="glide"
            intensity={0.55}
            className="lg:col-span-4 lg:text-right"
          >
            <p className="text-sm text-slate-300">
              Operations · Workforce · Payroll · Digital
            </p>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. CASE STUDIES GRID + FILTER */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
          {/* Minimal Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FILTER_OPTIONS.map((label) => {
                const isActive = activeFilter === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveFilter(label)}
                    className={`relative pb-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="storiesFilterUnderline"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7700] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-slate-400">
              {filteredStories.length}{' '}
              {filteredStories.length === 1 ? 'case study' : 'case studies'}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {activeFilter === 'All' ? (
              <motion.div
                key="all-stories"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                className="space-y-16 sm:space-y-20"
              >
                {/* Row 1: Stories 01 & 02 */}
                <LineSyncGroup className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
                  <LineSyncItem lane={0} className="h-full">
                    <StoryCard study={CASE_STUDIES[0]} onOpen={setSelectedStudy} />
                  </LineSyncItem>
                  <LineSyncItem lane={1} className="h-full">
                    <StoryCard study={CASE_STUDIES[1]} onOpen={setSelectedStudy} />
                  </LineSyncItem>
                </LineSyncGroup>

                {/* Row 2: Stories 03 & 04 */}
                <LineSyncGroup className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
                  <LineSyncItem lane={0} className="h-full">
                    <StoryCard study={CASE_STUDIES[2]} onOpen={setSelectedStudy} />
                  </LineSyncItem>
                  <LineSyncItem lane={1} className="h-full">
                    <StoryCard study={CASE_STUDIES[3]} onOpen={setSelectedStudy} />
                  </LineSyncItem>
                </LineSyncGroup>

                {/* Row 3: Story 05 Full-Width Featured Split (natural visual anchor) */}
                <LineSyncGroup
                  mode="split"
                  className="border-t border-white/15 pt-10 lg:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center group"
                >
                  <LineSyncColumn role="glide" intensity={0.75} className="lg:col-span-6">
                    <button
                      type="button"
                      onClick={() => setSelectedStudy(featuredFifth)}
                      className="block w-full overflow-hidden rounded-2xl border border-white/10 aspect-[4/3] bg-[#0a0a0c] cursor-pointer text-left"
                      aria-label={`Read full story: ${featuredFifth.title}`}
                    >
                      <img
                        src={featuredFifth.image}
                        alt={featuredFifth.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        width={1200}
                        height={900}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                  </LineSyncColumn>

                  <LineSyncColumn role="anchor" intensity={0.5} className="lg:col-span-6 space-y-6">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.14em]">
                        <span className="text-[#ff7700]">{featuredFifth.category}</span>
                        <span className="text-slate-400 tabular-nums">{featuredFifth.number}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                        {featuredFifth.title}
                      </h2>
                      <p className="text-sm font-medium text-slate-400">
                        {featuredFifth.personName} — {featuredFifth.personRole}
                      </p>
                    </div>

                    <div className="divide-y divide-white/10 border-y border-white/10 text-sm">
                      <div className="py-3.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                          The Challenge
                        </p>
                        <p className="text-slate-300 leading-relaxed">{featuredFifth.challenge}</p>
                      </div>
                      <div className="py-3.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                          The WAL GROUPS Approach
                        </p>
                        <p className="text-slate-300 leading-relaxed">{featuredFifth.approach}</p>
                      </div>
                      <div className="py-3.5 space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                          The Outcome
                        </p>
                        <p className="text-slate-300 leading-relaxed">{featuredFifth.outcome}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(featuredFifth)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer group/btn"
                      >
                        <span>Read Full Story</span>
                        <ArrowRight className="w-4 h-4 accent-icon transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </LineSyncColumn>
                </LineSyncGroup>
              </motion.div>
            ) : (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                className="max-w-3xl mx-auto"
              >
                {filteredStories.map((study) => (
                  <StoryCard key={study.id} study={study} onOpen={setSelectedStudy} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollSheet>

      {/* 3. CLOSING CALL TO ACTION */}
      <ScrollSheet
        className="z-[2] bg-[#000000] border-t border-white/10"
        innerClassName="py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
            <BaselineRow>
              <BaselineSegment index={0} total={3}>Your Business</BaselineSegment>{' '}
              <BaselineSegment index={1} total={3}>Could Be Our Next</BaselineSegment>{' '}
              <BaselineSegment index={2} total={3}>
                <span className="text-[#ff7700]">Success Story.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Every business has operational challenges. Let&apos;s find a smarter way to manage
            yours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={openBookDemo}
              className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-8 py-3.5 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Schedule a Meeting</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={() => navigate('/contact')}
              className="btn-secondary bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 transition-colors cursor-pointer"
            >
              Contact Our Team
            </motion.button>
          </div>
        </div>
      </ScrollSheet>

      {/* 4. DETAILED CASE STUDY READER MODAL */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            key="story-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedStudy(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
          >
            <motion.div
              key={selectedStudy.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${
                isLightMode
                  ? 'bg-white border-slate-200 text-slate-900'
                  : 'bg-[#0a0a0c] border-white/15 text-slate-100'
              }`}
            >
              {/* Top Sticky Bar */}
              <div
                className={`sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b backdrop-blur-md ${
                  isLightMode
                    ? 'bg-white/95 border-slate-200'
                    : 'bg-[#0a0a0c]/95 border-white/10'
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#ff7700]">Story {selectedStudy.number}</span>
                  <span className={isLightMode ? 'text-slate-300' : 'text-white/25'}>/</span>
                  <span className={isLightMode ? 'text-slate-600' : 'text-slate-400'}>
                    {selectedStudy.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close case study"
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    isLightMode
                      ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Hero Photo */}
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={selectedStudy.image}
                  alt={selectedStudy.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-10 space-y-8">
                <div className="space-y-3">
                  <h3
                    id="case-study-modal-title"
                    className={`text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
                      isLightMode ? 'text-[#041e42]' : 'text-white'
                    }`}
                  >
                    {selectedStudy.title}
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <p className={isLightMode ? 'text-slate-700 font-medium' : 'text-slate-300 font-medium'}>
                      {selectedStudy.personName} — {selectedStudy.personRole}
                    </p>
                  </div>
                </div>

                {/* Structured Narrative */}
                <div
                  className={`divide-y border-y ${
                    isLightMode
                      ? 'divide-slate-200 border-slate-200'
                      : 'divide-white/10 border-white/10'
                  }`}
                >
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <p className="sm:col-span-4 text-xs font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                      01 · The Challenge
                    </p>
                    <p
                      className={`sm:col-span-8 text-sm sm:text-base leading-relaxed ${
                        isLightMode ? 'text-[#1f2937]' : 'text-slate-300'
                      }`}
                    >
                      {selectedStudy.challenge}
                    </p>
                  </div>
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <p className="sm:col-span-4 text-xs font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                      02 · The WAL GROUPS Approach
                    </p>
                    <p
                      className={`sm:col-span-8 text-sm sm:text-base leading-relaxed ${
                        isLightMode ? 'text-[#1f2937]' : 'text-slate-300'
                      }`}
                    >
                      {selectedStudy.approach}
                    </p>
                  </div>
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <p className="sm:col-span-4 text-xs font-bold uppercase tracking-[0.14em] text-[#ff7700]">
                      03 · The Outcome
                    </p>
                    <p
                      className={`sm:col-span-8 text-sm sm:text-base leading-relaxed ${
                        isLightMode ? 'text-[#1f2937]' : 'text-slate-300'
                      }`}
                    >
                      {selectedStudy.outcome}
                    </p>
                  </div>
                </div>

                {/* Pull Quote */}
                {selectedStudy.quote && (
                  <blockquote
                    className={`pl-5 border-l-2 border-[#ff7700] space-y-2 italic text-base sm:text-lg leading-relaxed ${
                      isLightMode ? 'text-[#041e42]' : 'text-white'
                    }`}
                  >
                    <Quote className="w-5 h-5 text-[#ff7700]" />
                    <p>&ldquo;{selectedStudy.quote}&rdquo;</p>
                    <footer
                      className={`not-italic text-xs font-semibold ${
                        isLightMode ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      {selectedStudy.personName}, {selectedStudy.personRole}
                    </footer>
                  </blockquote>
                )}

                {/* Modal Navigation & CTA */}
                <div
                  className={`pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isLightMode ? 'border-slate-200' : 'border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedStudy(
                          CASE_STUDIES[(selectedIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
                        )
                      }
                      className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isLightMode
                          ? 'text-slate-700 hover:text-[#ff7700]'
                          : 'text-slate-300 hover:text-[#ff7700]'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedStudy(CASE_STUDIES[(selectedIndex + 1) % CASE_STUDIES.length])
                      }
                      className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isLightMode
                          ? 'text-slate-700 hover:text-[#ff7700]'
                          : 'text-slate-300 hover:text-[#ff7700]'
                      }`}
                    >
                      <span>Next Story</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStudy(null);
                      openBookDemo();
                    }}
                    className="btn-glass bg-transparent hover:bg-white/10 text-white font-medium text-sm px-6 py-3 rounded-xl border border-white/25 hover:border-white/45 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Schedule a Meeting</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
