import React from 'react';
import { motion } from 'motion/react';
import { MOTION_EASE } from './RevealMask';
import { ScrollSheet } from './ScrollSheet';
import { BaselineRow, BaselineSegment } from './BaselineText';
import { LineSyncGroup, LineSyncItem } from './LineSyncGrid';

interface PartnerPillar {
  number: string;
  title: string;
  description: string;
}

const PARTNER_PILLARS: PartnerPillar[] = [
  {
    number: '01',
    title: 'Everything Your Business Needs, Under One Partnership',
    description:
      'Logistics, recruitment, HR, payroll, accounting, procurement, compliance, and digital support working together as one team.',
  },
  {
    number: '02',
    title: 'Experienced People. Smarter Technology.',
    description:
      'Automation handles repetitive work while our specialists focus on decisions, communication, and follow-through.',
  },
  {
    number: '03',
    title: 'We Adapt to Your Business.',
    description:
      'Start with the support you need today and expand smoothly as your operations grow.',
  },
  {
    number: '04',
    title: 'We Take Your Operations Personally.',
    description:
      'Clear communication, real ownership, and consistent care behind every truck, employee, and invoice.',
  },
];

export const WhyPartnerSection: React.FC = () => {
  return (
    <ScrollSheet
      aria-label="Why Partner With WAL GROUPS"
      className="z-[3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#000000] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Simple Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff7700]">
            YOUR OPERATIONAL BACKBONE
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            <BaselineRow>
              <BaselineSegment index={0} total={2}>
                Why Partner With
              </BaselineSegment>{' '}
              <BaselineSegment index={1} total={2}>
                <span className="text-[#ff7700]">WAL GROUPS?</span>
              </BaselineSegment>
            </BaselineRow>
          </h2>
          <p className="text-base sm:text-lg font-medium text-slate-200">
            One Business. Multiple Moving Parts. One Team Behind It All.
          </p>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            No juggling multiple vendors or chasing separate teams. We work quietly alongside your
            leadership to keep everyday operations moving.
          </p>
        </div>

        {/* Clean 2x2 Hairline Pillars — Left stays calm on line, Right glides beside it */}
        <LineSyncGroup className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {PARTNER_PILLARS.map((pillar, index) => (
            <LineSyncItem
              key={pillar.number}
              lane={index % 2}
              row={Math.floor(index / 2)}
              className="pt-5 border-t border-white/10 space-y-2 group transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span className="font-mono tabular-nums text-xs font-bold text-[#ff7700]">
                {pillar.number}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
            </LineSyncItem>
          ))}
        </LineSyncGroup>

        {/* Simple Closing Line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
        >
          <p className="text-sm sm:text-base font-semibold text-white">
            More Than Outsourcing. A Partnership Built Around Your Growth.
          </p>
          <p className="text-xs sm:text-sm text-[#ff7700] font-medium whitespace-nowrap">
            WAL GROUPS — Operations Behind Your Growth.
          </p>
        </motion.div>
      </div>
    </ScrollSheet>
  );
};
