import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface AuthShellProps {
  title: string;
  subtitle?: string;
  wordmark?: boolean;
  role?: 'alert';
  children?: ReactNode;
}

export function AuthShell({ title, subtitle, wordmark = false, role, children }: AuthShellProps) {
  return (
    <main
      role={role}
      className="pt-safe pb-safe pl-safe pr-safe relative isolate flex min-h-dvh w-full flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] bg-gradient-glow"
      />
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-5 px-4 py-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-xl2 bg-gradient-accent text-on-accent shadow-glow"
          >
            <Icon name="dumbbell" size={34} strokeWidth={2.25} />
          </span>
          <h1
            className={`font-display font-bold uppercase leading-none ${
              wordmark ? 'text-hero tracking-[0.2em]' : 'text-display tracking-wide'
            }`}
          >
            {title}
          </h1>
          {subtitle ? <p className="text-body text-secondary">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </main>
  );
}
