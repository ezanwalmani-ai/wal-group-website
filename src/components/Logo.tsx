import React, { useId } from 'react';
import { motion } from 'motion/react';

export type LogoSize = 'sm' | 'md' | 'lg' | 'xl';

export interface LogoProps {
  className?: string;
  onClick?: () => void;
  size?: LogoSize;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
  sm: 'h-9 sm:h-10 w-auto',
  md: 'h-11 sm:h-12 w-auto',
  lg: 'h-14 sm:h-16 w-auto',
  xl: 'h-18 sm:h-20 w-auto',
};

const W_GLYPH_PATH =
  'M0 100H46L61 158L81 100H119L139 158L154 100H200L164 200H122L100 138L78 200H36Z';
const A_STAR_CUTOUT_PATH =
  'M264 114Q270 144 302 150Q270 156 264 186Q258 156 226 150Q258 144 264 114Z';
const A_STEM_PATH = 'M280 100H320V200H280Z';
const L_GLYPH_PATH = 'M332 68L374 46V200H332Z';

// Evenly spaced optical centers across the exact 0..420 width of "wal." (center = 210)
const GROUP_LETTERS: Array<{ char: string; x: number }> = [
  { char: 'G', x: 76 },
  { char: 'R', x: 143 },
  { char: 'O', x: 210 },
  { char: 'U', x: 277 },
  { char: 'P', x: 344 },
];

/**
 * Official Wal Group vector logo ("wal." + orange dot + bold balanced "GROUP").
 * Pure vector SVG with per-letter centering so GROUP stays razor-sharp and
 * optically centered at every screen resolution and navbar size.
 */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  onClick,
  size = 'md',
}) => {
  const rawId = useId();
  const maskId = `wal-cut-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <motion.div
      onClick={onClick}
      whileHover={onClick ? { scale: 1.02 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`inline-flex items-center select-none shrink-0 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      title="Wal Group"
    >
      <svg
        viewBox="0 44 422 214"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="wal. GROUP"
        className={`${SIZE_CLASSES[size]} shrink-0 block`}
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="44"
            width="422"
            height="170"
          >
            <rect x="0" y="44" width="422" height="170" fill="#FFFFFF" />
            <path d={A_STAR_CUTOUT_PATH} fill="#000000" />
          </mask>
        </defs>

        {/* Bold geometric "wal" wordmark with 4-point star negative space cutout */}
        <g fill="#FFFFFF">
          <g mask={`url(#${maskId})`}>
            <path d={W_GLYPH_PATH} />
            <circle cx="264" cy="150" r="52" />
            <path d={A_STEM_PATH} />
          </g>
          <path d={L_GLYPH_PATH} />
        </g>

        {/* Signature orange period dot */}
        <circle cx="401" cy="181" r="19" fill="#FF6A00" />

        {/* Crisp, optically balanced "GROUP" submark */}
        <g
          fill="#FF6A00"
          fontFamily="Montserrat, system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="40"
          textAnchor="middle"
        >
          {GROUP_LETTERS.map(({ char, x }) => (
            <text key={char} x={x} y="252">
              {char}
            </text>
          ))}
        </g>
      </svg>
    </motion.div>
  );
};
