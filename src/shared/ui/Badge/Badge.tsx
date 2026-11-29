import type { ReactNode } from 'react';
import './Badge.scss';

export type BadgeTone = 'neutral' | 'primary' | 'accent' | 'warning';

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}
