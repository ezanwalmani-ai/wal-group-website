import React from 'react';
import { motion } from 'motion/react';
import { Globe, Search, Share2, Mail, Database, Target, Layers, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { ScrollSheet } from '../components/ScrollSheet';
import { ScrollTextReveal } from '../components/ScrollTextReveal';
import { RevealMask, MOTION_EASE } from '../components/RevealMask';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const SPECTRUM = [
  { icon: Globe, title: '1. Website Design & Dev', desc: 'Mobile-responsive, fast-loading, SEO-optimized, and conversion-focused web layouts.' },
  { icon: Search, title: '2. Search Engine Optimization (SEO)', desc: 'Keyword research, technical on-page SEO, high-authority backlinking, and local search visibility.' },
  { icon: Share2, title: '3. Social Media & Paid Ads', desc: 'Community management and targeted campaigns across LinkedIn, Instagram, Meta, and Google.' },
  { icon: Mail, title: '4. Email Marketing Campaigns', desc: 'Segmented automated email drips, newsletter design, A/B testing, and deliverability optimization.' },
  { icon: Database, title: '5. Comprehensive CRM Solutions', desc: 'System setup, workflow automation, lead pipeline tracking, and reporting dashboards.' },
];

export const DigitalMarketingPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      <section className="pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <RevealMask as="div" immediate delay={0.04} duration={0.55}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
                Digital Marketing Operations
              </span>
            </RevealMask>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              <RevealMask immediate delay={0.12} duration={0.7}>
                Content-Driven Digital Marketing
              </RevealMask>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.22, ease: MOTION_EASE }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Cut through the digital noise with outcome-based growth strategies. Full-stack marketing across SEO, social media, CRM, and email campaigns.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.3, ease: MOTION_EASE }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.button onClick={openBookDemo} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button onClick={() => navigate('/contact')} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-secondary px-6 py-3.5 text-sm font-semibold cursor-pointer">
                Contact Growth Team
              </motion.button>
            </motion.div>
          </div>
          <div className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
              alt="Digital Marketing Analytics Dashboard"
              containerClassName="rounded-2xl overflow-hidden border border-white/10"
              className="w-full h-auto object-cover"
              width={800}
              height={550}
              entranceAnimation="scaleUp"
              hoverEffect="zoom"
              priority={true}
            />
          </div>
        </div>
      </section>

      <ScrollSheet className="z-[1] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.55, ease: MOTION_EASE }}
              className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-3"
            >
              <Layers className="w-8 h-8 text-[#ff7700] accent-icon" />
              <h3 className="text-xl font-bold text-white">One-Stop Shop Solution</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                End-to-end digital marketing from websites and SEO to social media, CRM, email marketing, and workflow automation coordinated under one roof.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
              className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-3"
            >
              <Target className="w-8 h-8 text-[#ff7700] accent-icon" />
              <h3 className="text-xl font-bold text-white">Outcome-Based Model</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We track qualified leads, conversions, and revenue generated from every campaign instead of vanity impressions.
              </p>
            </motion.div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center">
              <ScrollTextReveal shiftY={36} tilt={1.6}>
                Full Digital Spectrum Coverage
              </ScrollTextReveal>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPECTRUM.map(({ icon: Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: MOTION_EASE }}
                  className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-3"
                >
                  <Icon className="w-7 h-7 text-[#ff7700] accent-icon" />
                  <h4 className="font-bold text-white text-base">{title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollSheet>

      <ScrollSheet className="z-[2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10 text-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            <ScrollTextReveal shiftY={38} tilt={1.8}>
              Ready to build a predictable growth engine?
            </ScrollTextReveal>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.button onClick={openBookDemo} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer">
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button onClick={() => navigate('/services')} whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 360, damping: 24 }} className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer">
              All Services
            </motion.button>
          </div>
        </div>
      </ScrollSheet>
    </div>
  );
};
