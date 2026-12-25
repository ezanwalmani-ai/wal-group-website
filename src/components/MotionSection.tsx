import React from 'react';
import { motion } from 'motion/react';
import { MOTION_EASE } from './RevealMask';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export const MotionSection: React.FC<MotionSectionProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.62,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 26, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: duration,
        ease: MOTION_EASE,
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
