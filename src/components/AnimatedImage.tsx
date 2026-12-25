import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { getResponsiveSrcSet, getOptimizedImageUrl } from '../lib/imageOptimizer';
import { MOTION_EASE } from './RevealMask';

export interface AnimatedImageProps {
  src: string;
  srcSet?: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  alt: string;
  className?: string;
  containerClassName?: string;
  hoverEffect?: 'zoom' | 'lift' | 'glow' | 'tilt' | 'none';
  entranceAnimation?: 'fadeIn' | 'scaleUp' | 'slideUp' | 'slideLeft' | 'slideRight';
  floating?: boolean;
  priority?: boolean;
  overlay?: React.ReactNode;
}

export const AnimatedImage: React.FC<AnimatedImageProps> = ({
  src,
  srcSet,
  avifSrcSet,
  webpSrcSet,
  sizes,
  width = 800,
  height = 500,
  alt,
  className = '',
  containerClassName = '',
  hoverEffect = 'zoom',
  entranceAnimation = 'scaleUp',
  floating = false,
  priority = false,
  overlay,
}) => {
  const [isLoaded, setIsLoaded] = useState(priority);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const parallaxY = useTransform(smoothScroll, [0, 1], [-14, 14]);
  const parallaxScale = useTransform(smoothScroll, [0, 0.5, 1], [1.08, 1.03, 1.06]);

  // Compute optimized default fallback WebP URL with dynamic resizing
  const computedSrc = getOptimizedImageUrl(src, priority ? 1200 : width, 80, 'webp');

  // Auto-generate AVIF and WebP responsive srcSets for all assets
  const computedAvifSrcSet = avifSrcSet || getResponsiveSrcSet(src, [360, 600, 800, 1200, 1600], 75, 'avif');
  const computedWebpSrcSet = webpSrcSet || getResponsiveSrcSet(src, [360, 600, 800, 1200, 1600], 75, 'webp');
  const computedSrcSet = srcSet || computedWebpSrcSet;

  const computedSizes = sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 800px';

  // Immediately reveal already-cached images without waiting for onLoad
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [computedSrc]);

  // Define entrance variants based on prop
  const getEntranceVariants = () => {
    switch (entranceAnimation) {
      case 'fadeIn':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.5, ease: MOTION_EASE } },
        };
      case 'slideUp':
        return {
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: MOTION_EASE } },
        };
      case 'slideLeft':
        return {
          hidden: { opacity: 0, x: -20 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: MOTION_EASE } },
        };
      case 'slideRight':
        return {
          hidden: { opacity: 0, x: 20 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: MOTION_EASE } },
        };
      case 'scaleUp':
      default:
        return {
          hidden: { opacity: 0, scale: 0.96, y: 14 },
          visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.68, ease: MOTION_EASE } },
        };
    }
  };

  // Hover animations
  const getHoverAnimation = () => {
    switch (hoverEffect) {
      case 'lift':
        return { y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } };
      case 'glow':
        return { scale: 1.02, boxShadow: '0 0 25px rgba(255, 102, 0, 0.35)', transition: { duration: 0.4 } };
      case 'tilt':
        return { rotate: 1.2, scale: 1.02, transition: { type: 'spring', stiffness: 250, damping: 18 } };
      case 'none':
        return {};
      case 'zoom':
      default:
        return {};
    }
  };

  const entranceVariants = getEntranceVariants();

  if (priority) {
    return (
      <motion.div
        ref={frameRef}
        initial={{ opacity: 1, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: MOTION_EASE }}
        className={`relative overflow-hidden group bg-[#080d17] ${containerClassName}`}
      >
        <picture className="w-full h-full block">
          {computedAvifSrcSet && (
            <source
              type="image/avif"
              srcSet={computedAvifSrcSet}
              sizes={computedSizes}
            />
          )}
          {computedWebpSrcSet && (
            <source
              type="image/webp"
              srcSet={computedWebpSrcSet}
              sizes={computedSizes}
            />
          )}
          <img
            ref={imgRef}
            src={computedSrc}
            srcSet={computedSrcSet}
            sizes={computedSizes}
            width={width}
            height={height}
            alt={alt}
            loading="eager"
            decoding="sync"
            // @ts-ignore fetchpriority is valid in HTML5 and React 18.2+
            fetchPriority="high"
            className={`w-full h-full object-cover opacity-100 ${className}`}
          />
        </picture>
        {overlay}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={frameRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '200px 0px 80px 0px' }}
      variants={entranceVariants}
      whileHover={getHoverAnimation()}
      animate={
        floating
          ? {
              y: [0, -6, 0],
              transition: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }
          : undefined
      }
      className={`relative overflow-hidden group bg-[#080d17] ${containerClassName}`}
    >
      {/* Subtle Dark Skeleton/Placeholder to prevent layout shift */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#080d17]/80 transition-opacity duration-300 pointer-events-none" />
      )}

      {/* Picture wrapper with continuous scroll-linked subtle parallax */}
      <motion.div
        style={{ y: parallaxY, scale: parallaxScale }}
        className="w-full h-full will-change-transform"
      >
        <picture className="w-full h-full block">
          {computedAvifSrcSet && (
            <source
              type="image/avif"
              srcSet={computedAvifSrcSet}
              sizes={computedSizes}
            />
          )}
          {computedWebpSrcSet && (
            <source
              type="image/webp"
              srcSet={computedWebpSrcSet}
              sizes={computedSizes}
            />
          )}
          <motion.img
            ref={imgRef}
            src={computedSrc}
            srcSet={computedSrcSet}
            sizes={computedSizes}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
            decoding="async"
            // @ts-ignore fetchpriority is valid in HTML5 and React 18.2+
            fetchPriority="auto"
            onLoad={() => setIsLoaded(true)}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`w-full h-full object-cover ${
              hoverEffect === 'zoom'
                ? 'transition-transform duration-700 ease-out group-hover:scale-105'
                : ''
            } ${className}`}
          />
        </picture>
      </motion.div>

      {/* Subtle Shine Reflection on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

      {/* Optional Overlay Content */}
      {overlay}
    </motion.div>
  );
};

