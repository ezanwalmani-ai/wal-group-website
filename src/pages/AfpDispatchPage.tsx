import React from 'react';
import { Truck, Clock, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { AnimatedImage } from '../components/AnimatedImage';
import { useBooking } from '../context/BookingContext';

interface Props {
  navigate: (path: string) => void;
}

const FEATURES = [
  { icon: Truck, title: 'Amazon Relay Experts', desc: 'Load booking, route optimization, driver assignment, appointment management, and proactive exception handling.' },
  { icon: Clock, title: 'Real-Time HOS Log Audit', desc: 'Continuous ELD monitoring, hours forecasting, proactive alerts before violation thresholds, and context logging.' },
  { icon: MapPin, title: 'Proactive Load Resolution', desc: 'Eliminating empty deadhead miles, rebidding on dropped loads, and managing swaps and load transfer gaps.' },
  { icon: ShieldCheck, title: 'BOL & Document Audit', desc: 'Verifying Bills of Lading, load confirmation paperwork, returned delivery receipts, and factoring readiness.' },
];

export const AfpDispatchPage: React.FC<Props> = ({ navigate }) => {
  const { openBookDemo } = useBooking();

  return (
    <div className="font-sans bg-[#000000] text-slate-100 min-h-screen">
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7700]">
              Amazon Freight Operations
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              AFP Dispatch Support Services
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Complete shift management for Amazon Freight Partners. Certified Relay specialists managing load booking, route gaps, ELD hours of service, and shift completion.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={openBookDemo} className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold cursor-pointer">
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => navigate('/contact')} className="btn-secondary px-6 py-3.5 text-sm font-semibold cursor-pointer">
                Contact AFP Team
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <AnimatedImage
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
              alt="Amazon Freight Relay Dashboard and Fleet Logistics"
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
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="service-card glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
              <Icon className="w-7 h-7 text-[#ff7700] accent-icon" />
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-white/10 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Keep every Relay block on time.</h2>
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
