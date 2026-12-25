import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { MOTION_EASE } from './RevealMask';
import { BaselineRow, BaselineSegment } from './BaselineText';
import { LineSyncGroup, LineSyncItem } from './LineSyncGrid';
import {
  ScanSearch,
  Cpu,
  Activity,
  TrendingUp,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

interface WorkflowStep {
  number: string;
  phase: string;
  title: string;
  icon: React.ElementType;
  description: string;
  label: string;
  statement: string;
}

interface CompanyMetric {
  id: string;
  display: string;
  target?: number;
  suffix?: string;
  label: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    phase: 'IDENTIFY',
    title: 'Identify Operational Gaps',
    icon: ScanSearch,
    description:
      'Rising fleet overhead, driver shortages, compliance exposure, dispatch inefficiencies, and peak-season hiring pressure.',
    label: 'The Challenge:',
    statement: 'Growing operational costs and fragmented workflows.',
  },
  {
    number: '02',
    phase: 'OPTIMIZE',
    title: 'Deploy AI & Specialized Teams',
    icon: Cpu,
    description:
      'AI-powered voicebots, bilingual recruitment, 24/7 dispatch teams, bookkeeping, payroll, and dedicated back-office specialists.',
    label: 'The Solution:',
    statement: 'The right people, technology, and processes working together.',
  },
  {
    number: '03',
    phase: 'EXECUTE',
    title: 'Manage Real-Time Operations',
    icon: Activity,
    description:
      'Dispatch coordination, Amazon Relay support, Netradyne performance monitoring, timecard audits, payroll processing, and compliance tracking.',
    label: 'The Outcome:',
    statement: 'Better operational visibility, accountability, and execution.',
  },
  {
    number: '04',
    phase: 'SCALE',
    title: 'Scale Without Operational Complexity',
    icon: TrendingUp,
    description:
      'Expand fleet capacity, manage seasonal demand, streamline workflows, and support business growth without continuously expanding your in-house administrative team.',
    label: 'The Result:',
    statement: 'A leaner, more organized, growth-ready operation.',
  },
];

const COMPANY_METRICS: CompanyMetric[] = [
  {
    id: 'support',
    display: '24/7/365',
    label: 'Operational Support',
  },
  {
    id: 'team',
    display: '50+',
    target: 50,
    suffix: '+',
    label: 'Team Members',
  },
  {
    id: 'clients',
    display: '20+',
    target: 20,
    suffix: '+',
    label: 'Clients Served',
  },
  {
    id: 'experience',
    display: '5+ Years',
    target: 5,
    suffix: '+ Years',
    label: 'Operational Experience',
  },
];

const AnimatedMetricValue: React.FC<{ metric: CompanyMetric; active: boolean }> = ({
  metric,
  active,
}) => {
  const [value, setValue] = useState<number>(metric.target ?? 0);

  useEffect(() => {
    if (metric.target === undefined) return;
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setValue(metric.target);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const duration = 1200;
    const target = metric.target;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    setValue(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, metric.target]);

  if (metric.target === undefined) {
    return <span className="tabular-nums">{metric.display}</span>;
  }

  return (
    <span className="tabular-nums">
      {active ? value : metric.target}
      {metric.suffix}
    </span>
  );
};

export const TimelineSection: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [metricsInView, setMetricsInView] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'center 0.35'],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const trackScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      if (latest < 0.25) setActiveStep(0);
      else if (latest < 0.5) setActiveStep(1);
      else if (latest < 0.75) setActiveStep(2);
      else setActiveStep(3);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  useEffect(() => {
    const node = metricsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setMetricsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scroll-sheet relative z-[2] -mt-6 sm:-mt-8 rounded-t-[28px] sm:rounded-t-[44px] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff7700]">
            5+ YEARS OF OPERATIONAL EXPERIENCE
          </p>

          <h2
            className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                From Operational Challenges to
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Scalable Logistics Operations.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            End-to-end logistics support, combining experienced teams, AI-powered workflows, and
            real-time operational execution — 24/7/365.
          </p>
        </motion.div>

        {/* Four-Step Connected Workflow */}
        <div className="relative">
          {/* Desktop horizontal connecting track anchored along the step nodes */}
          <div className="hidden lg:block absolute top-[22px] left-[calc(12.5%-4px)] right-[calc(12.5%-4px)] h-px bg-white/15 pointer-events-none">
            <motion.div
              style={{ scaleX: trackScale }}
              className="h-full bg-[#ff7700] origin-left"
            />
          </div>

          {/* Mobile / Tablet vertical connecting rail */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-[21px] w-px bg-white/15 pointer-events-none sm:hidden"
          />

          <LineSyncGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 relative z-10">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isReached = activeStep >= index;

              return (
                <LineSyncItem
                  key={step.number}
                  lane={index}
                  className="relative flex flex-row sm:flex-col items-stretch gap-4 sm:gap-5 group"
                >
                  {/* Step Node & Directional Connector */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center lg:justify-start relative shrink-0 z-10">
                    <motion.div
                      animate={{ scale: isReached ? 1.06 : 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                      className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors duration-300 bg-[#000000] shrink-0 ${
                        isReached
                          ? 'border-[#ff7700] text-[#ff7700]'
                          : 'border-white/20 text-slate-400 group-hover:border-[#ff7700]/70 group-hover:text-[#ff7700]'
                      }`}
                    >
                      <Icon className="w-4 h-4 accent-icon" />
                    </motion.div>

                    {/* Desktop directional chevron between step columns */}
                    {index < WORKFLOW_STEPS.length - 1 && (
                      <ChevronRight
                        aria-hidden="true"
                        className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-hover:text-[#ff7700] transition-colors pointer-events-none"
                      />
                    )}
                  </div>

                  {/* Step Card */}
                  <div
                    className={`service-card flex-1 rounded-2xl border p-5 sm:p-6 bg-[#0b0b0d] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                      isReached
                        ? 'border-[#ff7700]/45 group-hover:border-[#ff7700]/70'
                        : 'border-white/10 group-hover:border-[#ff7700]/55'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase">
                        <span className="font-mono tabular-nums text-[#ff7700]">
                          STEP {step.number}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">
                          —
                        </span>
                        <span className="text-slate-400">{step.phase}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug tracking-tight">
                        {step.title}
                      </h3>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 text-xs leading-relaxed">
                      <span className="font-semibold text-[#ff7700]">{step.label}</span>{' '}
                      <span className="text-slate-300">{step.statement}</span>
                    </div>
                  </div>
                </LineSyncItem>
              );
            })}
          </LineSyncGroup>
        </div>

        {/* Company Metrics Strip */}
        <motion.div
          ref={metricsRef}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-white/10 bg-[#0b0b0d] stat-card grid grid-cols-2 lg:grid-cols-4 overflow-hidden"
        >
          {COMPANY_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`px-5 py-6 sm:px-7 sm:py-8 text-center flex flex-col items-center justify-center gap-1.5 ${
                idx >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''
              } ${
                idx % 2 === 1 ? 'border-l border-white/10' : idx === 2 ? 'lg:border-l border-white/10' : ''
              }`}
            >
              <div className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight leading-none">
                <AnimatedMetricValue metric={metric} active={metricsInView} />
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-3xl mx-auto space-y-4 pt-2"
        >
          <h3
            className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                You Focus on Growing Your Fleet.
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">We Handle the Operations Behind It.</span>
              </BaselineSegment>
            </BaselineRow>
          </h3>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            From dispatch and recruitment to payroll, compliance, and AI-powered automation, WAL
            GROUPS helps trucking businesses build efficient, scalable operations.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/success-stories')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff7700] hover:text-[#ff8f2e] transition-colors cursor-pointer group"
            >
              <span>Explore Client Case Studies &amp; Success Stories</span>
              <ArrowRight className="w-4 h-4 accent-icon transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
