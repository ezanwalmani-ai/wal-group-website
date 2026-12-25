import React, { createContext, useContext, useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'motion/react';

const LineSyncContext = createContext<MotionValue<number> | null>(null);

interface LineSyncGroupProps {
  children: React.ReactNode;
  className?: string;
  /** Scroll range where sibling lanes glide at different speeds and snap cleanly onto the same line */
  mode?: 'converge' | 'split';
}

/**
 * Shared continuous scroll track for side-by-side cards, columns, or workflow steps.
 * Neighbors travel at different vertical speeds so scrolling DOWN or UP creates the exact
 * fluid wave sensation from the reference video: one item sits calmly on the line while
 * the item next to it glides smoothly into alignment beside it.
 */
export const LineSyncGroup: React.FC<LineSyncGroupProps> = ({
  children,
  className = '',
  mode = 'converge',
}) => {
  const groupRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: groupRef,
    offset: mode === 'split' ? ['start end', 'end start'] : ['start 96%', 'start 36%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 112,
    damping: 24,
    mass: 0.4,
    restDelta: 0.001,
  });

  return (
    <LineSyncContext.Provider value={smooth}>
      <div ref={groupRef} className={className}>
        {children}
      </div>
    </LineSyncContext.Provider>
  );
};

interface LineSyncItemProps {
  children: React.ReactNode;
  /** Horizontal column index: 0 stays calm on the line, higher lanes glide further to meet it */
  lane?: number;
  /** Optional row index for multi-row grids so row 1 snaps onto the line slightly before row 2 */
  row?: number;
  className?: string;
  /** Subtle scale settle paired with vertical differential glide */
  scaleOnArrive?: boolean;
  /** Pass hover props directly to avoid double motion wrappers */
  whileHover?: React.ComponentProps<typeof motion.div>['whileHover'];
  whileTap?: React.ComponentProps<typeof motion.div>['whileTap'];
}

export const LineSyncItem: React.FC<LineSyncItemProps> = ({
  children,
  lane = 0,
  row = 0,
  className = '',
  scaleOnArrive = true,
  whileHover,
  whileTap,
}) => {
  const parentProgress = useContext(LineSyncContext);
  const localRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: fallbackRaw } = useScroll({
    target: localRef,
    offset: ['start 96%', 'start 36%'],
  });
  const fallbackSmooth = useSpring(fallbackRaw, {
    stiffness: 112,
    damping: 24,
    mass: 0.4,
    restDelta: 0.001,
  });

  const progress = parentProgress ?? fallbackSmooth;

  // Lane 0 is the calm baseline anchor; siblings next to it travel further & lock slightly later
  const clampedLane = Math.max(0, Math.min(lane, 5));
  const rowShift = Math.min(row * 0.14, 0.35);
  const start = Math.min(rowShift + clampedLane * 0.08, 0.45);
  const end = Math.min(0.48 + rowShift + clampedLane * 0.14, 1);

  const startY = 14 + clampedLane * 34 + row * 12;
  const startScale = scaleOnArrive ? Math.max(0.955, 0.99 - clampedLane * 0.012) : 1;

  const y = useTransform(progress, [start, end], [startY, 0]);
  const scale = useTransform(progress, [start, end], [startScale, 1]);
  const opacity = useTransform(progress, [start, Math.min(start + 0.28, end)], [0.45, 1]);

  if (prefersReduced) {
    return (
      <div ref={localRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={localRef}
      style={{ y, scale, opacity }}
      whileHover={whileHover}
      whileTap={whileTap}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface LineSyncColumnProps {
  children: React.ReactNode;
  /**
   * "anchor": stays calm & nearly locked in line (like the left text column at 00:05–00:08).
   * "glide": travels at a noticeably faster differential vertical speed right beside it.
   */
  role: 'anchor' | 'glide';
  /** Strength multiplier for the glide differential (default 1) */
  intensity?: number;
  className?: string;
}

/**
 * Dual-speed opposing-pace column for split 2-column bands.
 * Works continuously through the full viewport pass (both scrolling down AND up).
 */
export const LineSyncColumn: React.FC<LineSyncColumnProps> = ({
  children,
  role,
  intensity = 1,
  className = '',
}) => {
  const parentProgress = useContext(LineSyncContext);
  const localRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: fallbackRaw } = useScroll({
    target: localRef,
    offset: ['start end', 'end start'],
  });
  const fallbackSmooth = useSpring(fallbackRaw, {
    stiffness: 112,
    damping: 24,
    mass: 0.4,
    restDelta: 0.001,
  });

  const progress = parentProgress ?? fallbackSmooth;

  const yRange: [number, number, number] =
    role === 'anchor'
      ? [14 * intensity, 0, -12 * intensity]
      : [66 * intensity, 0, -54 * intensity];

  const y = useTransform(progress, [0, 0.5, 1], yRange);

  if (prefersReduced) {
    return (
      <div ref={localRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={localRef}
      style={{ y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};
