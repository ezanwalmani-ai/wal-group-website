import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ScrollTextRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Starting horizontal drift in px (positive glides left into place, negative glides right) */
  shiftX?: number;
  /** Starting vertical offset inside the clip mask in px */
  shiftY?: number;
  /** Starting tilt in degrees that smoothly straightens to 0 as user scrolls */
  tilt?: number;
  /** Optional wrapper element tag */
  as?: 'div' | 'span';
}

/**
 * Continuous scroll-scrubbed typography reveal.
 * Motion stays physically tied to scroll progress in both directions with damped spring inertia.
 */
export const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  children,
  className = '',
  shiftX = 0,
  shiftY = 46,
  tilt = 2.1,
  as = 'span',
}) => {
  const wrapperRef = useRef<HTMLDivElement & HTMLSpanElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 98%', 'start 66%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.38,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [shiftY, 0]);
  const x = useTransform(smooth, [0, 1], [shiftX, 0]);
  const rotate = useTransform(smooth, [0, 1], [tilt, 0]);
  const opacity = useTransform(smooth, [0, 0.25, 1], [0.22, 0.92, 1]);

  const Wrapper = as === 'div' ? 'div' : 'span';
  const MotionInner = as === 'div' ? motion.div : motion.span;

  return (
    <Wrapper
      ref={wrapperRef}
      className={`${as === 'div' ? 'block' : 'inline-block'} overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] ${className}`}
    >
      <MotionInner
        style={{ y, x, rotate, opacity }}
        className={`${as === 'div' ? 'block' : 'inline-block'} origin-left will-change-transform`}
      >
        {children}
      </MotionInner>
    </Wrapper>
  );
};
