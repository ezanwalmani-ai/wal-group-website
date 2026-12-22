import React from 'react';
import { IndustriesSlider } from '../components/IndustriesSlider';
import { Globe, Search, Share2, Mail, Database, Target, Layers, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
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
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
              Digital Marketing Operations
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Content-Driven Digital Marketing
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Cut through the digital noise with outcome-based growth strategies. Full-stack marketing across SEO, social media, CRM, and email campaigns.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => navigate('/contact')} className="btn-secondary px-6 py-3.5 text-sm font-semibold cursor-pointer">
                Contact Growth Team
              </button>
            </div>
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

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-3">
              <Layers className="w-8 h-8 text-[#ff7700] accent-icon" />
              <h3 className="text-xl font-bold text-white">One-Stop Shop Solution</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                End-to-end digital marketing from websites and SEO to social media, CRM, email marketing, and workflow automation coordinated under one roof.
              </p>
            </div>
            <div className="service-card glass-panel p-7 sm:p-8 rounded-2xl border border-white/10 space-y-3">
              <Target className="w-8 h-8 text-[#ff7700] accent-icon" />
              <h3 className="text-xl font-bold text-white">Outcome-Based Model</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We track qualified leads, conversions, and revenue generated from every campaign instead of vanity impressions.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center">Full Digital Spectrum Coverage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPECTRUM.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
                  <Icon className="w-7 h-7 text-[#ff7700] accent-icon" />
                  <h4 className="font-bold text-white text-base">{title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-4">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Industries We Serve</h2>
              <p className="text-sm text-slate-300">Explore how our marketing operations adapt across diverse industry verticals.</p>
            </div>
            <IndustriesSlider />
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Ready to build a predictable growth engine?</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold cursor-pointer">
            <span>Book a Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => navigate('/services')} className="btn-secondary px-7 py-3.5 text-sm font-semibold cursor-pointer">
            All Services
          </button>
        </div>
      </section>
    </div>
  );
};
