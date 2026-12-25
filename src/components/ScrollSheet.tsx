import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ScrollSheetProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** Slight upward overlap creating layered rounded cards sliding smoothly over one another */
  overlap?: boolean;
  /** Subtle ambient scale settle on inner content as the sheet glides into view */
  scaleInner?: boolean;
  id?: string;
  'aria-label'?: string;
}

/**
 * Tactile layered sheet section inspired by the smooth rounded card transitions in the reference video.
 */
export const ScrollSheet: React.FC<ScrollSheetProps> = ({
  children,
  className = '',
  innerClassName = '',
  overlap = true,
  scaleInner = true,
  id,
  'aria-label': ariaLabel,
}) => {
  const sheetRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ['start end', 'start 28%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.45,
    restDelta: 0.001,
  });

  const sheetY = useTransform(smooth, [0, 1], [38, 0]);
  const contentScale = useTransform(smooth, [0, 1], scaleInner ? [0.965, 1] : [1, 1]);
  const contentOpacity = useTransform(smooth, [0, 0.45, 1], [0.85, 0.96, 1]);

  return (
    <motion.section
      ref={sheetRef}
      id={id}
      aria-label={ariaLabel}
      style={{ y: sheetY }}
      className={`scroll-sheet relative rounded-t-[28px] sm:rounded-t-[44px] will-change-transform ${
        overlap ? '-mt-6 sm:-mt-8' : ''
      } ${className}`}
    >
      <motion.div
        style={{ scale: contentScale, opacity: contentOpacity }}
        className={`will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </motion.section>
  );
};
