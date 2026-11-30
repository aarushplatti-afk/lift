import type { ReactNode } from 'react';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import type { IconName } from '../../components/ui/Icon';

interface SectionProps {
  title: string;
  icon: IconName;
  children: ReactNode;
}

export function Section({ title, icon, children }: SectionProps) {
  return (
    <section aria-label={title} className="flex flex-col gap-2">
      <h2 className="flex items-center gap-2 px-1 font-display text-title font-bold uppercase leading-none tracking-wide">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-control bg-accent-tint text-accent"
        >
          <Icon name={icon} size={18} />
        </span>
        {title}
      </h2>
      <Card className="flex flex-col gap-4">{children}</Card>
    </section>
  );
}

export function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 text-body">
      <span className="text-secondary">{label}</span>
      <span className="min-w-0 break-words text-right tabular-nums">{value}</span>
    </div>
  );
}
