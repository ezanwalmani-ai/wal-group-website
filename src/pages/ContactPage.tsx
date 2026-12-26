import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { ScrollSheet } from '../components/ScrollSheet';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncItem } from '../components/LineSyncGrid';
import { saveContactSubmissionToSupabase, saveLeadToSupabase } from '../lib/supabase';
import contactHeroImg from '../assets/images/contact_hero_minimal_1798222317412.jpg';

interface Props {
  navigate: (path: string) => void;
}

const INQUIRY_AREAS = [
  {
    index: '01',
    value: 'Logistics & Transportation',
    title: 'Logistics & Transportation',
    description:
      'Fleet operations, dispatch support, Amazon DSP/AFP operations, transportation coordination and trucking business support.',
  },
  {
    index: '02',
    value: 'Workforce & Recruitment',
    title: 'Workforce & Recruitment',
    description:
      'Talent acquisition, candidate sourcing, recruitment support, workforce management and staffing solutions.',
  },
  {
    index: '03',
    value: 'Business & Administrative Support',
    title: 'Business & Administrative Support',
    description:
      'Back-office operations, payroll coordination, bookkeeping support, compliance administration and business process management.',
  },
  {
    index: '04',
    value: 'Procurement & Purchasing',
    title: 'Procurement & Purchasing',
    description:
      'Strategic sourcing support, supplier coordination, purchasing operations and procurement administration.',
  },
  {
    index: '05',
    value: 'Technology & Automation',
    title: 'Technology & Automation',
    description:
      'Website development, AI-powered solutions, voice automation, workflow optimization and digital transformation.',
  },
  {
    index: '06',
    value: 'Strategic Partnerships',
    title: 'Strategic Partnerships',
    description:
      'Business collaborations, international partnerships, outsourcing opportunities and long-term commercial relationships.',
  },
];

const AREA_OPTIONS = [
  'Logistics & Transportation',
  'Workforce & Recruitment',
  'Business & Administrative Support',
  'Procurement & Purchasing',
  'Technology & Automation',
  'Strategic Partnerships',
  'Careers',
  'General Inquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactPage: React.FC<Props> = () => {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    areaOfInterest: 'Logistics & Transportation',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState({ email: '', area: '' });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothHeroScroll = useSpring(heroScroll, { stiffness: 120, damping: 28, mass: 0.35 });
  const heroBgY = useTransform(smoothHeroScroll, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(smoothHeroScroll, [0, 1], [1.02, 1.1]);
  const heroTextY = useTransform(smoothHeroScroll, [0, 1], ['0%', '-10%']);
  const heroTextOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.35]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectArea = (areaValue: string) => {
    setFormData((prev) => ({
      ...prev,
      areaOfInterest: areaValue,
      subject: prev.subject.trim() ? prev.subject : `${areaValue} Inquiry`,
    }));
    setSubmitted(false);
    setSubmitError('');
    scrollToElement('general-inquiries');
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('enquire@thewalgroup.in');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = formData.fullName.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setSubmitError(
        'Please complete your full name, business email, and requirements before submitting.'
      );
      return;
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setSubmitError('Please enter a valid business email address.');
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const effectiveSubject = formData.subject.trim()
      ? `[${formData.areaOfInterest}] ${formData.subject.trim()}`
      : `${formData.areaOfInterest} Inquiry`;

    const enrichedMessage = [
      `Area of Interest: ${formData.areaOfInterest}`,
      formData.country.trim() ? `Country: ${formData.country.trim()}` : '',
      '',
      cleanMessage,
    ]
      .filter((line, idx) => line !== '' || idx === 2)
      .join('\n')
      .trim();

    const targetEmail = 'enquire@thewalgroup.in';

    let supabaseSaved = false;
    let serverSaved = false;

    try {
      try {
        const res = await saveContactSubmissionToSupabase({
          fullName: cleanName,
          email: cleanEmail,
          phone: formData.phone.trim(),
          companyName: formData.companyName.trim(),
          subject: effectiveSubject,
          message: enrichedMessage,
          targetEmail,
        });
        supabaseSaved = Boolean(res?.success);

        if (supabaseSaved) {
          saveLeadToSupabase({
            name: cleanName,
            email: cleanEmail,
            phone: formData.phone.trim(),
            company: formData.companyName.trim(),
            country: formData.country.trim(),
            service: formData.areaOfInterest,
            source: 'Contact Page Inquiry',
            challenges: cleanMessage,
            status: 'New',
          }).catch(() => {});
        }
      } catch {
        supabaseSaved = false;
      }

      try {
        const apiRes = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: cleanName,
            email: cleanEmail,
            phone: formData.phone.trim(),
            companyName: formData.companyName.trim(),
            subject: effectiveSubject,
            message: enrichedMessage,
            targetEmail,
          }),
        });
        if (apiRes.ok) {
          const json = await apiRes.json().catch(() => ({}));
          serverSaved = Boolean(json?.success);
        }
      } catch {
        serverSaved = false;
      }

      if (!supabaseSaved && !serverSaved) {
        setSubmitError(
          'Unable to send your inquiry right now. Please try again or email us directly at enquire@thewalgroup.in.'
        );
        return;
      }

      setLastSubmitted({ email: cleanEmail, area: formData.areaOfInterest });
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* 01 — HERO */}
      <section
        ref={heroRef}
        className="dark-surface-hero relative min-h-[84vh] flex flex-col justify-between bg-[#000000] text-white overflow-hidden pt-20 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10"
      >
        {/* Serene twilight architectural backdrop */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 will-change-transform bg-[#0a0b0e]"
        >
          <img
            src={contactHeroImg}
            alt="Minimalist WAL GROUPS glass architectural corridor at dusk"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/94 via-[#000000]/74 to-[#000000]/42" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/22 to-[#000000]/55" />
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12 will-change-transform"
        >
          <div className="max-w-4xl space-y-8">
            <RevealMask as="div" immediate delay={0.05} duration={0.55}>
              <p className="uppercase text-[#ff7700]">Contact WAL GROUPS</p>
            </RevealMask>

            <h1 className="text-white" style={{ textWrap: 'balance' }}>
              <RevealMask immediate delay={0.14} duration={0.75}>
                Let&apos;s Start a
              </RevealMask>{' '}
              <RevealMask immediate delay={0.26} duration={0.78}>
                <span className="text-[#ff7700]">Conversation.</span>
              </RevealMask>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: MOTION_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 pt-6 border-t border-white/15 max-w-3xl"
            >
              <p className="text-slate-200 leading-relaxed">
                Whether you&apos;re looking for operational support, exploring a business
                partnership, interested in our services or considering a career with us, we&apos;d
                like to hear from you.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Tell us a little about what you&apos;re looking for. Our team will make sure your
                inquiry reaches the right people.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Minimal Scroll Cue */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={() => scrollToElement('choose-an-area')}
            className="group inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] rounded-sm py-1"
            aria-label="Scroll to Choose an Area"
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

          <a
            href="mailto:enquire@thewalgroup.in"
            className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] text-slate-400 hover:text-[#ff7700] transition-colors whitespace-nowrap"
          >
            enquire@thewalgroup.in
          </a>
        </div>
      </section>

      {/* 02 — CHOOSE AN AREA */}
      <ScrollSheet className="z-[1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div id="choose-an-area" className="scroll-mt-24 max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="uppercase text-[#ff7700]">Choose an Area</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    How Can We
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Work Together?</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-4 pb-1">
              <p className="text-slate-400">
                Select the area that best describes your inquiry.
              </p>
            </div>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {INQUIRY_AREAS.map((area, idx) => {
              const isSelected = formData.areaOfInterest === area.value;
              return (
                <LineSyncItem
                  key={area.index}
                  lane={idx % 3}
                  row={Math.floor(idx / 3)}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectArea(area.value)}
                    className="group relative w-full h-full pt-6 pb-2 border-t border-white/10 text-left flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff7700] transition-colors"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="contactAreaActiveLine"
                        transition={{ duration: 0.35, ease: MOTION_EASE }}
                        className="absolute top-[-1px] left-0 right-0 h-[1px] bg-[#ff7700] pointer-events-none"
                      />
                    )}

                    <div className="space-y-4">
                      <span
                        className={`block font-mono text-[10px] tracking-[0.28em] tabular-nums transition-colors ${
                          isSelected ? 'text-[#ff7700]' : 'text-slate-500 group-hover:text-[#ff7700]'
                        }`}
                      >
                        {area.index}
                      </span>
                      <h3 className="text-lg sm:text-xl font-medium text-white tracking-[-0.01em] leading-snug">
                        {area.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">{area.description}</p>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors whitespace-nowrap ${
                        isSelected ? 'text-[#ff7700]' : 'text-slate-300 group-hover:text-[#ff7700]'
                      }`}
                    >
                      <span>{isSelected ? 'Selected' : 'Explore'}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </button>
                </LineSyncItem>
              );
            })}
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 03 — GENERAL INQUIRIES (Sticky Editorial Anchor + Minimal Form) */}
      <ScrollSheet
        className="z-[2] bg-[#050507] border-t border-white/10"
        innerClassName="py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div id="general-inquiries" className="scroll-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Editorial Heading Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <p className="uppercase text-[#ff7700]">General Inquiries</p>
                <h2 className="text-white" style={{ textWrap: 'balance' }}>
                  <BaselineRow>
                    <BaselineSegment index={0} total={2}>
                      Tell Us What You
                    </BaselineSegment>{' '}
                    <BaselineSegment index={1} total={2}>
                      <span className="text-[#ff7700]">Have in Mind.</span>
                    </BaselineSegment>
                  </BaselineRow>
                </h2>
              </div>

              <div className="space-y-3 max-w-md">
                <p className="text-slate-200">
                  We believe every meaningful business relationship starts with a conversation.
                </p>
                <p className="text-slate-400">
                  Select the relevant area and share your requirements. Our team will review your
                  inquiry and get back to you.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-1.5 max-w-md">
                <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">
                  Selected Area
                </div>
                <div className="font-sans text-base font-medium text-white">
                  {formData.areaOfInterest}
                </div>
              </div>
            </div>

            {/* Minimal Form Column */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                {!submitted ? (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-7"
                  >
                    {submitError && (
                      <div
                        role="alert"
                        className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-sm"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-name"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Full Name *
                        </label>
                        <input
                          ref={nameInputRef}
                          id="inquiry-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-company"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="inquiry-company"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Organization name"
                          className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-email"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Business Email *
                        </label>
                        <input
                          id="inquiry-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-phone"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="inquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-country"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Country
                        </label>
                        <input
                          id="inquiry-country"
                          name="country"
                          type="text"
                          autoComplete="country-name"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="e.g. United States, Canada, India"
                          className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="inquiry-area"
                          className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                        >
                          Area of Interest
                        </label>
                        <select
                          id="inquiry-area"
                          name="areaOfInterest"
                          value={formData.areaOfInterest}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-lg bg-[#0d0e12] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                        >
                          {AREA_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-subject"
                        className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                      >
                        Subject
                      </label>
                      <input
                        id="inquiry-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Brief summary of your inquiry"
                        className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-message"
                        className="block font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300"
                      >
                        Tell Us About Your Requirements *
                      </label>
                      <textarea
                        id="inquiry-message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your operational goals, team needs, timeline or questions..."
                        className="w-full px-4 py-3.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors resize-y"
                      />
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={isSubmitting ? undefined : { y: -1 }}
                        whileTap={isSubmitting ? undefined : { scale: 0.99 }}
                        className="btn-glass py-3.5 px-8 rounded-xl bg-transparent hover:bg-white/10 text-white font-medium text-sm border border-white/25 hover:border-white/45 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Inquiry</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>

                      <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
                        Routed to enquire@thewalgroup.in
                      </span>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: MOTION_EASE }}
                    className="py-12 border-t border-white/10 space-y-6"
                  >
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl font-light text-white tracking-[-0.02em]">
                        Thank you. Your inquiry has been received.
                      </h3>
                      <p className="text-slate-300 max-w-lg leading-relaxed">
                        Our team is reviewing your request regarding{' '}
                        <span className="text-white font-medium">{lastSubmitted.area}</span> and
                        will respond to{' '}
                        <span className="text-white font-medium">{lastSubmitted.email}</span>{' '}
                        shortly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          companyName: '',
                          email: '',
                          phone: '',
                          country: '',
                          areaOfInterest: 'Logistics & Transportation',
                          subject: '',
                          message: '',
                        });
                      }}
                      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff7700] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Submit another inquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </ScrollSheet>

      {/* 04 — DIRECT CONTACT */}
      <ScrollSheet className="z-[3] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="uppercase text-[#ff7700]">Direct Contact</p>
              <h2 className="text-white" style={{ textWrap: 'balance' }}>
                <BaselineRow>
                  <BaselineSegment index={0} total={2}>
                    Prefer a Direct
                  </BaselineSegment>{' '}
                  <BaselineSegment index={1} total={2}>
                    <span className="text-[#ff7700]">Conversation?</span>
                  </BaselineSegment>
                </BaselineRow>
              </h2>
            </div>
            <div className="lg:col-span-5 pb-1">
              <p className="text-slate-400">
                For business inquiries, partnerships and general information:
              </p>
            </div>
          </div>

          <LineSyncGroup className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {/* Email */}
            <LineSyncItem lane={0} className="pt-6 border-t border-white/10 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                Email
              </div>
              <div className="flex items-center justify-between gap-3">
                <a
                  href="mailto:enquire@thewalgroup.in"
                  className="font-sans text-lg sm:text-xl font-light text-white hover:text-[#ff7700] transition-colors truncate"
                >
                  enquire@thewalgroup.in
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 hover:text-[#ff7700] transition-colors cursor-pointer py-1"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </LineSyncItem>

            {/* Website */}
            <LineSyncItem lane={1} className="pt-6 border-t border-white/10 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                Website
              </div>
              <a
                href="https://thewalgroup.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-sans text-lg sm:text-xl font-light text-white hover:text-[#ff7700] transition-colors"
              >
                <span>thewalgroup.in</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#ff7700] transition-colors" />
              </a>
            </LineSyncItem>

            {/* Location */}
            <LineSyncItem lane={2} className="pt-6 border-t border-white/10 space-y-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                Location
              </div>
              <div className="font-sans text-lg sm:text-xl font-light text-white leading-snug">
                India <span className="text-slate-500 mx-1.5">|</span> Supporting Businesses
                Worldwide
              </div>
            </LineSyncItem>
          </LineSyncGroup>
        </div>
      </ScrollSheet>

      {/* 05 — CLOSING STATEMENT */}
      <ScrollSheet className="z-[4] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050507] border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-7">
          <h2 className="text-white" style={{ textWrap: 'balance' }}>
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Let&apos;s Build Something
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">Together.</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>

          <p className="text-slate-300 max-w-xl mx-auto">
            The right partnerships create opportunities. The right execution turns them into
            results.
          </p>

          <div className="pt-6 border-t border-white/10 max-w-md mx-auto space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-white">
              WAL GROUPS
            </div>
            <div className="font-sans text-sm italic text-slate-400">
              We Run the Backend. So You Can Run the Business.
            </div>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
