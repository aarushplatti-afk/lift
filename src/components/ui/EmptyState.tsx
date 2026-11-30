import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: IconName;
}

export function EmptyState({ title, description, action, icon = 'dumbbell' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
      <span
        aria-hidden="true"
        className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-accent shadow-glow-sm ring-1 ring-border/60"
      >
        <Icon name={icon} size={28} />
      </span>
      <h2 className="text-title-sm font-semibold">{title}</h2>
      <p className="max-w-xs text-body-sm text-secondary">{description}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
