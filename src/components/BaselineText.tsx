import React, { createContext, useContext, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'motion/react';

const BaselineScrollContext = createContext<MotionValue<number> | null>(null);

interface BaselineRowProps {
  children: React.ReactNode;
  className?: string;
  /** Scroll range over which adjacent segments glide onto the same horizontal baseline */
  offset?: [NonNullable<Parameters<typeof useScroll>[0]>['offset'] extends (infer U)[] ? U : string, NonNullable<Parameters<typeof useScroll>[0]>['offset'] extends (infer U)[] ? U : string];
  as?: 'div' | 'span';
}

/**
 * Shared scroll-scrubbed baseline track inspired by the reference video (00:03, 00:09).
 * Adjacent <BaselineSegment> children share one continuous scroll clock so the first
 * phrase sits calmly on the line while its neighbor glides up beside it into alignment
 * — smoothly reversible both scrolling down and scrolling back up.
 */
export const BaselineRow: React.FC<BaselineRowProps> = ({
  children,
  className = '',
  as = 'span',
}) => {
  const rowRef = useRef<HTMLDivElement & HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 96%', 'start 62%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 118,
    damping: 25,
    mass: 0.36,
    restDelta: 0.001,
  });

  const Wrapper = as === 'div' ? 'div' : 'span';

  return (
    <BaselineScrollContext.Provider value={smooth}>
      <Wrapper
        ref={rowRef}
        className={`${as === 'div' ? 'block' : 'inline'} ${className}`}
      >
        {children}
      </Wrapper>
    </BaselineScrollContext.Provider>
  );
};

interface BaselineSegmentProps {
  children: React.ReactNode;
  /** 0 = calm anchor already near the line, higher = rises further & slightly later to meet it */
  index?: number;
  /** Total segments in this row (controls smooth stagger spread) */
  total?: number;
  className?: string;
  /** Optional subtle horizontal slide-in to lock beside the previous word */
  driftX?: number;
  /** Optional subtle tilt straightening onto the horizontal baseline */
  tilt?: number;
}

export const BaselineSegment: React.FC<BaselineSegmentProps> = ({
  children,
  index = 0,
  total = 2,
  className = '',
  driftX,
  tilt,
}) => {
  const parentProgress = useContext(BaselineScrollContext);
  const localRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: fallbackRaw } = useScroll({
    target: localRef,
    offset: ['start 96%', 'start 62%'],
  });
  const fallbackSmooth = useSpring(fallbackRaw, {
    stiffness: 118,
    damping: 25,
    mass: 0.36,
    restDelta: 0.001,
  });

  const progress = parentProgress ?? fallbackSmooth;

  // Staggered arrival onto the exact same baseline (y: 0, x: 0, rotate: 0, opacity: 1)
  const spread = Math.max(total - 1, 1);
  const ratio = Math.min(index / spread, 1);
  const start = ratio * 0.32;
  const end = Math.min(0.62 + ratio * 0.36, 1);

  const lift = 26 + ratio * 46;
  const xOffset = driftX ?? (index === 0 ? 0 : 12 + ratio * 14);
  const angle = tilt ?? (index === 0 ? 0.9 : 2.1 + ratio * 0.8);

  const y = useTransform(progress, [start, end], [lift, 0]);
  const x = useTransform(progress, [start, end], [xOffset, 0]);
  const rotate = useTransform(progress, [start, end], [angle, 0]);
  const opacity = useTransform(progress, [start, start + (end - start) * 0.4, end], [0.22, 0.9, 1]);

  if (prefersReduced) {
    return <span className={`inline-block align-bottom ${className}`}>{children}</span>;
  }

  return (
    <span
      ref={localRef}
      className={`inline-block overflow-hidden align-bottom pb-[0.09em] -mb-[0.09em] ${className}`}
    >
      <motion.span
        style={{ y, x, rotate, opacity }}
        className="inline-block origin-left will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
};
