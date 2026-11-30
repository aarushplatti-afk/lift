import { Icon, type IconName } from './Icon';

type Trend = 'up' | 'down' | 'flat';

interface StatTileProps {
  label: string;
  value: string;
  detail?: string;
  icon?: IconName;
  trend?: Trend;
}

const TREND_TEXT: Record<Trend, string> = {
  up: 'Up',
  down: 'Down',
  flat: 'No change',
};

const TREND_COLOR: Record<Trend, string> = {
  up: 'text-success',
  down: 'text-danger',
  flat: 'text-secondary',
};

export function StatTile({ label, value, detail, icon, trend }: StatTileProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-card bg-surface px-2 py-3 shadow-card ring-1 ring-border/50">
      {icon ? <Icon name={icon} size={20} className="text-accent" /> : null}
      <span className="flex items-center gap-1">
        <span
          className={`whitespace-nowrap font-display font-bold leading-none tabular-nums ${
            value.length > 6 ? 'text-[1.375rem]' : 'text-stat'
          }`}
        >
          {value}
        </span>
        {trend ? (
          <span className={TREND_COLOR[trend]}>
            <Icon
              name={trend === 'flat' ? 'minus' : 'trend'}
              size={16}
              strokeWidth={2.5}
              className={trend === 'down' ? '-scale-y-100' : ''}
            />
            <span className="sr-only">{TREND_TEXT[trend]}</span>
          </span>
        ) : null}
      </span>
      <span className="text-center text-caption font-medium uppercase tracking-wider text-secondary">
        {label}
      </span>
      {detail ? <span className="text-caption text-secondary tabular-nums">{detail}</span> : null}
    </div>
  );
}
