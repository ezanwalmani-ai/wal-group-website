import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import bengaluruOfficeImg from '../assets/images/bengaluru_office_interior_1798018885940.jpg';
import { ScrollSheet } from './ScrollSheet';
import { ScrollTextReveal } from './ScrollTextReveal';
import { AnimatedImage } from './AnimatedImage';
import { LineSyncGroup, LineSyncColumn } from './LineSyncGrid';

const OFFICE = {
  eyebrow: 'Indiranagar, Bengaluru · India',
  title: 'Our Headquarters',
  description:
    'Our leadership and operations teams work out of Indiranagar, Bengaluru, supporting Amazon DSP, freight partner, and back-office clients across North America and globally.',
  address:
    '55, 100 Feet Road, HAL 2nd Stage, Indiranagar 12th Main, Bengaluru, Karnataka 560038',
  hours: 'Mon – Sat, 9:00 AM – 7:00 PM IST',
  dispatchNote: '24/7 dispatch coverage for active fleets',
  phone: '+91 9481078663',
  email: 'thewalgroupinfo@gmail.com',
  capabilities: [
    'Amazon DSP & AFP strategy',
    'Global payroll & compliance',
    '24/7 dispatch operations',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=55+100+Feet+Road+HAL+2nd+Stage+Indiranagar+12th+Main+Bengaluru+Karnataka+560038',
};

export const InteractiveOfficeLocations: React.FC = () => {
  return (
    <ScrollSheet
      className="z-[2] bg-[#08080a] border-y border-white/10"
      innerClassName="py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LineSyncGroup mode="split" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Natural editorial office photograph */}
          <LineSyncColumn role="glide" intensity={0.8} className="lg:col-span-6">
            <figure className="space-y-3">
              <AnimatedImage
                src={bengaluruOfficeImg}
                alt="Wal Group workspace in Indiranagar, Bengaluru"
                width={1200}
                height={900}
                containerClassName="rounded-xl border border-white/10 bg-[#121215] aspect-[4/3]"
                className="w-full h-full object-cover object-center"
              />
              <figcaption className="text-xs text-slate-400">
                100 Feet Road, Indiranagar · Bengaluru
              </figcaption>
            </figure>
          </LineSyncColumn>

          {/* Calm, typographic office details */}
          <LineSyncColumn role="anchor" intensity={0.7} className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#ff7700] tracking-wide">
                {OFFICE.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                <ScrollTextReveal tilt={1.2}>
                  {OFFICE.title}
                </ScrollTextReveal>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {OFFICE.description}
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-white/10 text-sm">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-400">Address</dt>
                <dd className="text-slate-200 leading-relaxed">
                  {OFFICE.address}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-400">Hours</dt>
                <dd className="text-slate-200 leading-relaxed">
                  <div>{OFFICE.hours}</div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {OFFICE.dispatchNote}
                  </div>
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-400">Phone</dt>
                <dd className="text-slate-200 tabular-nums">
                  <a
                    href={`tel:${OFFICE.phone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-[#ff7700] transition-colors"
                  >
                    {OFFICE.phone}
                  </a>
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-400">Email</dt>
                <dd className="text-slate-200">
                  <a
                    href={`mailto:${OFFICE.email}`}
                    className="hover:text-[#ff7700] transition-colors break-all"
                  >
                    {OFFICE.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-medium text-slate-400">
                  Focus areas
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  {OFFICE.capabilities.join(' · ')}
                </p>
              </div>

              <a
                href={OFFICE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#ff7700] hover:text-[#ff944d] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </LineSyncColumn>
        </LineSyncGroup>
      </div>
    </ScrollSheet>
  );
};
