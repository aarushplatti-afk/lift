import type { Config } from 'tailwindcss';

const token = (name: string): string => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        'surface-3': token('surface-3'),
        border: token('border'),
        primary: token('text-primary'),
        secondary: token('text-secondary'),
        accent: token('accent'),
        'accent-2': token('accent-2'),
        glow: token('glow'),
        'accent-tint': 'rgb(var(--color-accent) / 0.15)',
        'on-accent': token('on-accent'),
        success: token('success'),
        danger: token('danger'),
        warning: token('warning'),
        'pr-gold': token('pr-gold'),
      },
      borderRadius: {
        card: 'var(--radius-card)',
        control: 'var(--radius-control)',
        xl2: 'var(--radius-hero)',
      },
      fontFamily: {
        sans: [
          '"Inter Variable"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: ['"Barlow Condensed"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: 'inset 0 1px 0 rgb(var(--highlight) / var(--highlight-alpha)), 0 1px 2px rgb(var(--shadow-ink) / calc(var(--shadow-ink-alpha) * 0.6)), 0 10px 24px -14px rgb(var(--shadow-ink) / var(--shadow-ink-alpha))',
        raised:
          'inset 0 1px 0 rgb(var(--highlight) / var(--highlight-alpha)), 0 2px 4px rgb(var(--shadow-ink) / calc(var(--shadow-ink-alpha) * 0.8)), 0 18px 40px -16px rgb(var(--shadow-ink) / var(--shadow-ink-alpha))',
        glow: '0 6px 22px -6px rgb(var(--color-glow) / 0.55), 0 0 0 1px rgb(var(--color-glow) / 0.12)',
        'glow-sm': '0 0 12px rgb(var(--color-glow) / 0.5)',
      },
      backgroundImage: {
        'gradient-accent':
          'linear-gradient(135deg, rgb(var(--color-accent)) 0%, rgb(var(--color-accent-2)) 100%)',
        'gradient-surface':
          'linear-gradient(180deg, rgb(var(--color-surface-2)) 0%, rgb(var(--color-surface)) 100%)',
        'gradient-glow':
          'radial-gradient(60% 100% at 50% 0%, rgb(var(--color-glow) / 0.3) 0%, transparent 70%)',
        'gradient-hero':
          'radial-gradient(120% 140% at 0% 0%, rgb(var(--color-glow) / 0.28) 0%, transparent 60%)',
      },
      transitionDuration: { fast: '150ms', base: '200ms', slow: '250ms' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.4, 0.64, 1)',
      },
      fontSize: {
        caption: ['0.75rem', '1rem'],
        'body-sm': ['0.875rem', '1.25rem'],
        body: ['1rem', '1.5rem'],
        'title-sm': ['1.125rem', '1.5rem'],
        title: ['1.5rem', '2rem'],
        stat: ['2rem', '2.5rem'],
        display: ['2.25rem', '2.5rem'],
        hero: ['3rem', '3rem'],
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.85)' },
          '60%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        'sheet-in': {
          from: { transform: 'translateY(24px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'dialog-in': {
          from: { transform: 'scale(0.96)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'toast-in': {
          from: { transform: 'translateY(12px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        shake: 'shake 0.4s ease-in-out',
        pop: 'pop 0.28s cubic-bezier(0.34, 1.4, 0.64, 1)',
        'sheet-in': 'sheet-in 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'dialog-in': 'dialog-in 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
        'fade-in': 'fade-in 0.2s ease-out',
        'toast-in': 'toast-in 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      minHeight: { tap: '44px' },
      minWidth: { tap: '44px' },
    },
  },
  plugins: [],
} satisfies Config;
