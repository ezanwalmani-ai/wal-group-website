import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface CinematicSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const CinematicSection: React.FC<CinematicSectionProps> = ({
  children,
  className = '',
  id,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const opacity = useTransform(smooth, [0, 0.16, 0.82, 1], [0.85, 1, 1, 0.95]);
  const scale = useTransform(smooth, [0, 0.18, 0.82, 1], [0.975, 1, 1, 0.985]);
  const y = useTransform(smooth, [0, 0.18, 0.82, 1], [32, 0, 0, -18]);

  return (
    <motion.section
      ref={containerRef}
      id={id}
      style={{
        opacity,
        scale,
        y,
        willChange: 'opacity, transform',
      }}
      className={`scroll-sheet relative rounded-t-[28px] sm:rounded-t-[44px] -mt-6 sm:-mt-8 ${className}`}
    >
      {children}
    </motion.section>
  );
};
