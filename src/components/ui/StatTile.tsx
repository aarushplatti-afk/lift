import { Icon, type IconName } from './Icon';

interface StatTileProps {
  label: string;
  value: string;
  detail?: string;
  icon?: IconName;
}

export function StatTile({ label, value, detail, icon }: StatTileProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-card bg-surface px-2 py-3 shadow-card ring-1 ring-border/50 [container-type:inline-size]">
      {icon ? <Icon name={icon} size={20} className="text-accent" /> : null}
      <span
        data-stat-value
        className="block max-w-full break-words text-center font-display text-[clamp(1.25rem,22cqi,2rem)] font-bold leading-none tabular-nums"
      >
        {value}
      </span>
      <span className="text-center text-caption font-medium uppercase tracking-wider text-secondary">
        {label}
      </span>
      {detail ? <span className="text-caption text-secondary tabular-nums">{detail}</span> : null}
    </div>
  );
}
