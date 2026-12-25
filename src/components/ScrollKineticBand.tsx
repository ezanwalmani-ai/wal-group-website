import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'motion/react';

/**
 * Scroll-linked horizontal kinetic typography band with velocity-reactive skew inertia.
 * Smoothly glides left/right in lockstep with Lenis scroll frames and leans subtly with scroll speed.
 */
export const ScrollKineticBand: React.FC = () => {
  const bandRef = useRef<HTMLElement>(null);

  const { scrollYProgress, scrollY } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
    restDelta: 0.001,
  });

  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-1800, 0, 1800], [-3.2, 0, 3.2]);
  const smoothSkew = useSpring(rawSkew, {
    stiffness: 180,
    damping: 26,
    mass: 0.3,
  });

  const topLineX = useTransform(smooth, [0, 1], ['8%', '-20%']);
  const bottomLineX = useTransform(smooth, [0, 1], ['-18%', '8%']);
  const badgeScale = useTransform(smooth, [0.15, 0.5, 0.85], [0.86, 1.06, 0.92]);
  const badgeRotate = useTransform(smooth, [0, 1], [-8, 6]);

  return (
    <section
      ref={bandRef}
      aria-label="Operational Philosophy"
      className="scroll-sheet relative z-[4] -mt-6 sm:-mt-8 rounded-t-[28px] sm:rounded-t-[44px] overflow-hidden py-16 sm:py-24 bg-[#000000] border-t border-white/10 select-none"
    >
      <motion.div
        style={{ skewX: smoothSkew }}
        className="flex flex-col gap-3 sm:gap-5 will-change-transform"
      >
        {/* Row 1 — drifts smoothly left on scroll */}
        <motion.div
          style={{ x: topLineX }}
          className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform"
        >
          <span className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-white">
            Relationships First.
          </span>
          <motion.span
            style={{ scale: badgeScale, rotate: badgeRotate }}
            aria-hidden="true"
            className="inline-flex items-center justify-center rounded-full bg-[#ff7700] text-slate-950 font-extrabold text-[clamp(1rem,2.3vw,1.8rem)] px-5 sm:px-7 py-2 sm:py-2.5 tracking-tight shrink-0 shadow-[0_10px_28px_rgba(255,119,0,0.28)]"
          >
            24/7/365
          </motion.span>
          <span
            aria-hidden="true"
            className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-[#ff7700]"
          >
            Business Follows.
          </span>
          <span
            aria-hidden="true"
            className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-white"
          >
            Relationships First.
          </span>
        </motion.div>

        {/* Row 2 — drifts smoothly right on scroll */}
        <motion.div
          style={{ x: bottomLineX }}
          className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform"
        >
          <span
            aria-hidden="true"
            className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-[#ff7700]"
          >
            WAL GROUPS
          </span>
          <span className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-white">
            Operations Behind Your Growth.
          </span>
          <span
            aria-hidden="true"
            className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.038em] leading-[0.95] text-[#ff7700]"
          >
            WAL GROUPS
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};
