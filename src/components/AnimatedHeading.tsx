import React from 'react';
import { motion } from 'motion/react';

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
  highlightWord?: string | string[];
  highlightWords?: string[];
  highlightClass?: string;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  className = '',
  as = 'span',
  highlightWord,
  highlightWords,
  highlightClass = 'gold-text italic font-serif'
}) => {
  const words = text.split(' ');

  const rawHighlights: string[] = [];
  if (highlightWord) {
    if (Array.isArray(highlightWord)) {
      rawHighlights.push(...highlightWord);
    } else {
      rawHighlights.push(...highlightWord.split(' '));
    }
  }
  if (highlightWords) {
    rawHighlights.push(...highlightWords);
  }

  const normalizedTargets = rawHighlights
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
    .filter(Boolean);

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.02,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '108%',
      rotate: 1.5,
      opacity: 0.001,
    },
    visible: {
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 0.58,
        ease: [0.19, 1, 0.22, 1],
      },
    },
  };

  const Component = 
    as === 'h1' ? motion.h1 :
    as === 'h2' ? motion.h2 :
    as === 'h3' ? motion.h3 :
    as === 'div' ? motion.div :
    motion.span;

  return (
    <Component
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`inline-flex flex-wrap gap-x-[0.25em] gap-y-[0.08em] ${className}`}
    >
      {words.map((word, i) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const isHighlighted = normalizedTargets.includes(cleanWord);

        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
          >
            <motion.span
              variants={wordVariants}
              className={`inline-block origin-left will-change-transform ${isHighlighted ? highlightClass : ''}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
};
