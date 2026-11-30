import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary: 'bg-gradient-accent text-on-accent shadow-glow disabled:shadow-none',
  secondary: 'bg-surface-3 text-primary shadow-card',
  ghost: 'bg-transparent text-accent active:bg-accent-tint',
  danger: 'bg-danger text-on-accent shadow-card',
};

const sizes: Record<Size, string> = {
  md: 'min-h-tap px-4 text-body',
  lg: 'min-h-[52px] px-6 text-title-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-[transform,opacity,background-color] duration-fast ease-out-expo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:opacity-90 motion-safe:active:scale-[0.98] disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    />
  );
}
