import React from 'react';
import { motion } from 'motion/react';

export const MOTION_EASE = [0.19, 1, 0.22, 1] as const;

interface RevealMaskProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  /** Slight diagonal settling rotation matching editorial kinetic typography */
  tilt?: number;
  /** If true, animates immediately on mount (use for above-the-fold heroes) */
  immediate?: boolean;
  /** Optional wrapper element tag */
  as?: 'div' | 'span';
}

/**
 * Masked upward text/block reveal that clips cleanly inside an overflow-hidden frame
 * while preserving exact accessible DOM text content and zero layout shift.
 */
export const RevealMask: React.FC<RevealMaskProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  tilt = 1.4,
  immediate = false,
  as = 'span',
}) => {
  const MotionWrapper = as === 'div' ? motion.div : motion.span;
  const MotionInner = as === 'div' ? motion.div : motion.span;

  const innerVariants = {
    hidden: {
      y: '108%',
      rotate: tilt,
      opacity: 0.001,
    },
    visible: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        duration,
        delay,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <MotionWrapper
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : {
            whileInView: 'visible',
            viewport: { once: true, amount: 0.05 },
          })}
      className={`${as === 'div' ? 'block' : 'inline-block'} overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] ${className}`}
    >
      <MotionInner
        variants={innerVariants}
        className={`${as === 'div' ? 'block' : 'inline-block'} will-change-transform origin-left`}
      >
        {children}
      </MotionInner>
    </MotionWrapper>
  );
};
