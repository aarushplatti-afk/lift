import type { HTMLAttributes } from 'react';

type CardVariant = 'default' | 'hero';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const VARIANTS: Record<CardVariant, string> = {
  default: 'rounded-card bg-surface p-4 shadow-card ring-1 ring-border/50',
  hero: 'relative overflow-hidden rounded-xl2 bg-surface bg-gradient-hero p-5 shadow-raised ring-1 ring-border/60',
};

export function Card({ variant = 'default', className = '', ...rest }: CardProps) {
  return <div className={`${VARIANTS[variant]} ${className}`} {...rest} />;
}
