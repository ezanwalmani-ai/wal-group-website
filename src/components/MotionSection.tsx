import React from 'react';
import { ScrollSheet } from './ScrollSheet';

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  overlap?: boolean;
  scaleInner?: boolean;
  delay?: number;
  duration?: number;
  id?: string;
}

export const MotionSection: React.FC<MotionSectionProps> = ({
  children,
  className = '',
  innerClassName = '',
  overlap = true,
  scaleInner = true,
  id,
}) => {
  return (
    <ScrollSheet
      id={id}
      overlap={overlap}
      scaleInner={scaleInner}
      className={className}
      innerClassName={innerClassName}
    >
      {children}
    </ScrollSheet>
  );
};
