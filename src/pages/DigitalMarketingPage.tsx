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

import dmHeroImg from '../assets/images/digital_marketing_hero_twilight_1798224304302.jpg';
import dmStudioImg from '../assets/images/digital_marketing_studio_desk_1798224305995.jpg';

interface Props {
  navigate: (path: string) => void;
}

const SUPPORT_AREAS = [
  {
    index: '01',
    title: 'Social Media Management',
    summary:
      'Consistent social media activity helps businesses stay visible, communicate with their audience and strengthen brand recognition.',
    bullets: [
      'Managing business social media accounts.',
      'Planning and organizing content calendars.',
      'Coordinating regular posts and updates.',
      'Managing captions, hashtags and content descriptions.',
      'Scheduling social media content.',
      'Monitoring comments and audience interactions.',
      'Maintaining consistent brand communication.',
    ],
  },
  {
    index: '02',
    title: 'Content Creation & Brand Communication',
    summary:
      "Strong content communicates your brand's value and helps businesses build meaningful connections with their audience.",
    bullets: [
      'Developing social media content ideas.',
      'Creating marketing graphics and promotional creatives.',
      'Preparing captions and marketing copy.',
      'Coordinating promotional campaigns.',
      'Developing business announcements and updates.',
      'Maintaining brand consistency across digital channels.',
      'Supporting content planning for different platforms.',
    ],
  },
  {
    index: '03',
    title: 'Digital Advertising & Campaign Coordination',
    summary:
      'Digital advertising helps businesses reach relevant audiences and generate opportunities through online marketing channels.',
    bullets: [
      'Supporting digital advertising campaign setup.',
      'Coordinating campaign creatives and advertising content.',
      'Assisting with audience and campaign planning.',
      'Monitoring available campaign performance data.',
      'Tracking advertising activity and results.',
      'Organizing campaign reports.',
      'Supporting ongoing campaign optimization.',
    ],
  },
  {
    index: '04',
    title: 'Website Management & Optimization',
    summary:
      'Your website is an important part of your business identity and customer experience.',
    bullets: [
      'Website content updates and management.',
      'Updating service pages and business information.',
      'Managing website banners and promotional sections.',
      'Supporting landing page development.',
      'Coordinating website design improvements.',
      'Maintaining consistent brand presentation.',
      'Monitoring website content and functionality.',
    ],
  },
  {
    index: '05',
    title: 'Search Engine Optimization (SEO)',
    summary:
      'Search visibility helps potential customers discover your business when looking for relevant products and services.',
    bullets: [
      'Keyword research and content planning.',
      'On-page SEO support.',
      'Website content optimization.',
      'Meta titles and descriptions.',
      'Heading and content structure improvements.',
      'Image optimization and alternative text.',
      'SEO performance monitoring and reporting.',
    ],
  },
  {
    index: '06',
    title: 'Marketing Analytics & Performance Reporting',
    summary:
      'Understanding marketing performance helps businesses evaluate their digital activities and make informed decisions.',
    bullets: [
      'Monitoring social media performance.',
      'Tracking audience engagement and growth.',
      'Organizing website performance information.',
      'Reviewing available campaign metrics.',
      'Preparing marketing performance reports.',
      'Identifying content engagement patterns.',
      'Supporting data-driven marketing improvements.',
    ],
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Understand Your Business',
    description:
      'We learn about your business, services, target audience, marketing goals and existing digital presence.',
  },
  {
    index: '02',
    title: 'Develop the Marketing Plan',
    description:
      'We organize content priorities, platform requirements, campaign activities and marketing timelines.',
  },
  {
    index: '03',
    title: 'Create & Execute',
    description:
      'We coordinate content creation, social media activities, website updates and agreed marketing campaigns.',
  },
  {
    index: '04',
    title: 'Monitor & Manage',
    description:
      'We track digital activities, audience engagement and available performance information.',
  },
  {
    index: '05',
    title: 'Report & Improve',
    description:
      'We prepare marketing updates and identify opportunities to improve content, communication and digital performance.',
  },
];

const INDUSTRIES = [
  {
    index: '01',
    title: 'Logistics & Transportation Companies',
    description:
      'Digital branding, service promotion, social media management and business visibility.',
  },
  {
    index: '02',
    title: 'Small & Medium-Sized Businesses',
    description:
      'Affordable digital marketing operations to strengthen online presence and attract potential customers.',
  },
  {
    index: '03',
    title: 'IT & Technology Companies',
    description:
      'Service promotion, professional content, website management and B2B digital communication.',
  },
  {
    index: '04',
    title: 'Retail & E-commerce Businesses',
    description:
      'Product promotion, social media campaigns, content coordination and digital brand management.',
  },
  {
    index: '05',
    title: 'Recruitment & HR Companies',
    description:
      'Employer branding, job promotion, recruitment campaigns and professional social media communication.',
  },
  {
    index: '06',
    title: 'Startups & Growing Businesses',
    description:
      'Digital marketing support for businesses building their brand identity and establishing their online presence.',
  },
];

const ECOSYSTEM_GROUPS = [
  {
    category: 'Social & Channels',
    tools: ['Meta Business Suite', 'Facebook', 'Instagram', 'LinkedIn', 'YouTube'],
  },
  {
    category: 'Paid & Search',
    tools: ['Google Ads', 'Google Analytics 4', 'Google Search Console', 'Google Tag Manager'],
  },
  {
    category: 'Web & Creative',
    tools: ['WordPress', 'Webflow', 'Canva', 'Adobe Creative Cloud'],
  },
  {
    category: 'CRM & Analytics',
    tools: ['Mailchimp', 'HubSpot', 'Microsoft Excel', 'SEO & Marketing Analytics Platforms'],
  },
];

const WHY_REASONS = [
  {
    title: '5+ Years of Operational Experience',
    description:
      'Experience supporting business operations and digital workflows across different business environments.',
  },
  {
    title: '50+ Professionals',
    description:
      'A team supporting business functions, coordination and operational execution.',
  },
  {
    title: 'Consistent Brand Communication',
    description:
      'Organized content and communication to maintain a professional digital presence.',
  },
  {
    title: 'Flexible Engagement Models',
    description:
      'Marketing support aligned with your business goals, platforms and requirements.',
  },
  {
    title: 'Integrated Business Capabilities',
    description:
      'Digital marketing alongside website development, technology, recruitment, logistics and business operations support.',
  },
  {
    title: 'Ongoing Digital Support',
    description:
      'Consistent execution, monitoring and coordination to keep your digital presence active and organized.',
  },
];

const PAGE_DESCRIPTION =
  'WAL GROUPS provides digital marketing operations support including social media management, content creation, digital advertising coordination, website management, SEO and marketing performance reporting.';
const PAGE_KEYWORDS =
  'Digital Marketing Operations, Social Media Management, Content Creation, Digital Advertising Coordination, Website Management, SEO Support, Marketing Analytics & Reporting';

export const DigitalMarketingPage: React.FC<Props> = ({ navigate }) => {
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
            src={dmHeroImg}
            alt="Minimalist twilight creative direction studio overlooking a blue-hour city skyline"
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
              <p className="uppercase text-[#ff7700]">Digital Marketing Operations</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75} className="block">
                Stronger Digital Presence. Smarter Marketing.
              </RevealMask>{' '}
              <RevealMask immediate delay={0.28} duration={0.78} className="block mt-1">
                <span className="text-[#ff7700]">Measurable Business Growth.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pt-6 border-t border-white/15 max-w-5xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Building a successful digital presence requires more than posting content. It
                involves strategic planning, consistent communication, audience engagement, brand
                positioning and performance monitoring.
              </p>
              <p className="text-slate-300 leading-relaxed">
                At WAL GROUPS, we provide digital marketing operations support to help businesses
                strengthen their online presence, manage digital channels and execute consistent
                marketing activities.
              </p>
              <p className="text-slate-300 leading-relaxed">
                From social media management and content coordination to website management and
                marketing performance reporting, we help businesses keep their digital operations
                organized and aligned with their growth objectives.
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
                <span>Discuss Your Digital Marketing Needs</span>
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
            Brand Channels · Growth Operations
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
                      Digital Growth Starts With
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Consistent Execution.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div
                ref={studioPhotoRef}
                className="relative overflow-hidden rounded-xl border border-white/10 aspect-[3/4] max-h-[500px] w-full bg-[#0d0e12]"
              >
                <motion.img
                  src={dmStudioImg}
                  alt="Creative strategist desk with color cards, lookbook binders and camera at dusk"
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
                A strong digital presence helps businesses build credibility, connect with
                potential customers and create new growth opportunities.
              </motion.div>

              <div className="space-y-6 pt-8 border-t border-white/10 max-w-2xl">
                <p className="text-slate-300">
                  However, managing multiple platforms, producing content, maintaining websites and
                  monitoring marketing performance requires time, coordination and consistency.
                </p>
                <p className="text-slate-200">
                  At WAL GROUPS, we believe digital marketing should be an ongoing business
                  function supported by clear strategies, organized processes and consistent
                  execution.
                </p>
                <p className="text-slate-300">
                  Our focus is to help businesses maintain a professional digital presence,
                  strengthen brand communication and make better use of their online channels.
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
                  End-to-End Digital Marketing
                </BaselineSegment>{' '}
                <BaselineSegment index={1} total={2}>
                  <span className="text-[#ff7700]">Operations Support</span>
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
                      layoutId="dmActiveBar"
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
                        <div className="space-y-4 pt-4 border-t border-white/10 max-w-4xl">
                          <p className="uppercase text-slate-400">Our support includes:</p>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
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
                        </div>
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
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="uppercase text-[#ff7700]">How WAL GROUPS Works</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    A Structured Approach to
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Digital Marketing</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
              <p className="text-slate-400 max-w-md leading-relaxed">
                We align digital marketing activities with your business objectives, target
                audience and brand positioning.
              </p>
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
                  Digital Marketing Support Across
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
                    Connected With the Tools That Power
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    Digital Marketing
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right pb-1 space-y-2">
              <p className="uppercase text-slate-400">Proven Ecosystem Fluency</p>
            </div>
          </div>

          <p className="text-slate-300 max-w-2xl leading-relaxed">
            We work with digital platforms, creative tools, analytics systems and marketing
            technologies to support business marketing activities.
          </p>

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
            Platform support depends on team experience, client account access and agreed
            responsibilities.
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
                    Your Digital Marketing Operations.
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Supported by a Dedicated Team.</span>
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
          <p className="uppercase text-[#ff7700]">Digital Marketing Operations</p>
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Build a Stronger Digital Presence
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">With WAL GROUPS.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-slate-200">
              From social media management and content creation to website support and marketing
              analytics, we help businesses manage their digital marketing operations with greater
              consistency.
            </p>
            <p className="text-slate-400">
              Let WAL GROUPS support your digital presence while you focus on running and growing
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
              <span>Let&apos;s Discuss Your Marketing Goals</span>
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
