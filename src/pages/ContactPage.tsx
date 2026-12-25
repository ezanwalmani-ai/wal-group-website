import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollSheet } from '../components/ScrollSheet';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { BaselineRow, BaselineSegment } from '../components/BaselineText';
import { LineSyncGroup, LineSyncColumn } from '../components/LineSyncGrid';
import { DiscoveryCallWizard } from '../components/DiscoveryCallWizard';
import { InteractiveOfficeLocations } from '../components/InteractiveOfficeLocations';
import { SocialConnectButtons } from '../components/SocialConnectButtons';
import {
  Send,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Loader2,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';
import { saveContactSubmissionToSupabase, saveLeadToSupabase } from '../lib/supabase';

interface Props {
  navigate: (path: string) => void;
}

export const ContactPage: React.FC<Props> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<'wizard' | 'message'>('wizard');
  const [showOptional, setShowOptional] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [lastSubmittedEmail, setLastSubmittedEmail] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    subject: 'Direct to Leadership',
    message: '',
  });

  const getRoutedEmail = (_subj: string): 'thewalgroupinfo@gmail.com' => {
    return 'thewalgroupinfo@gmail.com';
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitError('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const targetEmail = getRoutedEmail(formData.subject || 'Direct to Leadership');
    setLastSubmittedEmail(formData.email || '');

    let supabaseSaved = false;
    let serverSaved = false;

    try {
      try {
        const res = await saveContactSubmissionToSupabase({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.companyName,
          subject: formData.subject,
          message: formData.message,
          targetEmail,
        });
        supabaseSaved = Boolean(res?.success);
        if (supabaseSaved) {
          saveLeadToSupabase({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            company: formData.companyName,
            service: formData.subject,
            source: 'Contact Page Direct Message',
            challenges: formData.message,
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
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            companyName: formData.companyName,
            subject: formData.subject,
            message: formData.message,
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
          'Unable to send your message right now. Please try again or reach us on WhatsApp at +91 9481078663.'
        );
        return;
      }

      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-slate-100 bg-[#000000]">
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="bg-[#000000] text-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <LineSyncGroup
          mode="split"
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
        >
          <LineSyncColumn role="anchor" className="lg:col-span-7 space-y-5">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                GET IN TOUCH · CONSULT &amp; SUPPORT
              </p>
            </RevealMask>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              <RevealMask immediate delay={0.1} duration={0.7}>
                Contact
              </RevealMask>{' '}
              <RevealMask immediate delay={0.2} duration={0.72}>
                <span className="text-[#ff7700]">WAL GROUP.</span>
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              Schedule a 30-minute meeting or send a direct message to our operations team.
              We typically respond within 2 business hours.
            </motion.p>
          </LineSyncColumn>

          <LineSyncColumn role="glide" intensity={0.65} className="lg:col-span-5 lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.34, ease: MOTION_EASE }}
              className="inline-flex p-1 rounded-xl bg-white/5 border border-white/15 gap-1.5"
            >
              <button
                type="button"
                onClick={() => setActiveTab('wizard')}
                className={`relative px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'wizard'
                    ? 'text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {activeTab === 'wizard' && (
                  <motion.span
                    layoutId="contactTabPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#ff7700] -z-0"
                  />
                )}
                <Calendar className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">Schedule a Meeting</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`relative px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'message'
                    ? 'text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {activeTab === 'message' && (
                  <motion.span
                    layoutId="contactTabPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#ff7700] -z-0"
                  />
                )}
                <Send className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">Direct</span>
              </button>
            </motion.div>
          </LineSyncColumn>
        </LineSyncGroup>
      </section>

      {/* 2. INTERACTIVE FORM / WIZARD SHEET */}
      <ScrollSheet
        className="z-[1] bg-[#050505] border-t border-white/10"
        innerClassName="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        scaleInner={false}
      >
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'wizard' ? (
              <motion.div
                key="contact-wizard"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
              >
                <DiscoveryCallWizard navigate={navigate} />
              </motion.div>
            ) : (
              <motion.div
                key="contact-message"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
                className="max-w-xl mx-auto"
              >
                {/* Minimal Open Form */}
                <div>
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="space-y-2.5">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
                          Direct
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                          <BaselineRow>
                            <BaselineSegment index={0} total={2}>Message</BaselineSegment>{' '}
                            <BaselineSegment index={1} total={2}>Leadership.</BaselineSegment>
                          </BaselineRow>
                        </h2>
                        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                          Send a short note straight to our leadership team. We typically reply
                          within 2 business hours.
                        </p>
                      </div>

                      {submitError && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs">
                          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label
                              htmlFor="direct-name"
                              className="block text-xs font-semibold text-slate-300"
                            >
                              Name
                            </label>
                            <input
                              id="direct-name"
                              type="text"
                              name="fullName"
                              required
                              value={formData.fullName}
                              onChange={handleChange}
                              placeholder="Your name"
                              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                            />
                          </div>

                          <div className="space-y-2">
                            <label
                              htmlFor="direct-email"
                              className="block text-xs font-semibold text-slate-300"
                            >
                              Email
                            </label>
                            <input
                              id="direct-email"
                              type="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="you@company.com"
                              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label
                            htmlFor="direct-message"
                            className="block text-xs font-semibold text-slate-300"
                          >
                            Message
                          </label>
                          <textarea
                            id="direct-message"
                            name="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="What would you like to discuss?"
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors resize-y"
                          />
                        </div>

                        {/* Progressive disclosure for optional details */}
                        <div>
                          <button
                            type="button"
                            onClick={() => setShowOptional((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-[#ff7700] transition-colors cursor-pointer"
                          >
                            {showOptional ? (
                              <Minus className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {showOptional
                                ? 'Hide optional details'
                                : 'Add phone, company, or topic (optional)'}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {showOptional && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25, ease: MOTION_EASE }}
                                className="overflow-hidden"
                              >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5">
                                  <div className="space-y-2">
                                    <label
                                      htmlFor="direct-phone"
                                      className="block text-xs font-semibold text-slate-300"
                                    >
                                      Phone
                                    </label>
                                    <input
                                      id="direct-phone"
                                      type="tel"
                                      name="phone"
                                      value={formData.phone}
                                      onChange={handleChange}
                                      placeholder="+1 (555) 000-0000"
                                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <label
                                      htmlFor="direct-company"
                                      className="block text-xs font-semibold text-slate-300"
                                    >
                                      Company
                                    </label>
                                    <input
                                      id="direct-company"
                                      type="text"
                                      name="companyName"
                                      value={formData.companyName}
                                      onChange={handleChange}
                                      placeholder="Company or DSP name"
                                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                                    />
                                  </div>

                                  <div className="sm:col-span-2 space-y-2">
                                    <label
                                      htmlFor="direct-subject"
                                      className="block text-xs font-semibold text-slate-300"
                                    >
                                      Topic
                                    </label>
                                    <select
                                      id="direct-subject"
                                      name="subject"
                                      value={formData.subject}
                                      onChange={handleChange}
                                      className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff7700] transition-colors"
                                    >
                                      <option value="Direct to Leadership">
                                        Direct to Leadership
                                      </option>
                                      <option value="Partnership Opportunity">Partnership</option>
                                      <option value="Sales Question">New Operations Inquiry</option>
                                      <option value="Existing Client Support">
                                        Existing Client
                                      </option>
                                      <option value="General Inquiry">General</option>
                                    </select>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="py-3.5 px-8 rounded-xl bg-[#ff7700] hover:bg-[#ff881a] text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <span>Send Message</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                        <SocialConnectButtons />
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-8 space-y-5"
                    >
                      <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        Note sent to leadership.
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
                        We received your message and will reply to{' '}
                        <span className="text-white font-semibold">{lastSubmittedEmail}</span>{' '}
                        within 2 business hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setShowOptional(false);
                          setFormData({
                            fullName: '',
                            email: '',
                            phone: '',
                            companyName: '',
                            subject: 'Direct to Leadership',
                            message: '',
                          });
                        }}
                        className="text-sm font-semibold text-[#ff7700] hover:text-[#ff944d] transition-colors cursor-pointer"
                      >
                        Send another note
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollSheet>

      {/* 3. INTERACTIVE GLOBAL LOCATIONS */}
      <InteractiveOfficeLocations />
    </div>
  );
};
