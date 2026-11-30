import { useMemo } from 'react';
import { Icon } from '../../components/ui/Icon';
import { StatTile } from '../../components/ui/StatTile';
import { listCompletedWorkouts } from '../../db/repos/workouts';
import { useLiveQuery } from '../../hooks/useLiveQuery';
import { useNow } from '../../hooks/useNow';
import { weekSummary } from '../../lib/calc/week';
import { formatVolumeCompact } from '../../lib/format';
import { useSettingsStore } from '../../store/settings';
import type { Workout } from '../../types/domain';
import { toExerciseTypes, useExerciseMap } from './useExerciseMap';

const DAY_INITIALS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;
const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export function WeekStrip() {
  const unit = useSettingsStore((s) => s.settings.unit);
  const workouts = useLiveQuery<Workout[] | null>(() => listCompletedWorkouts(), [], null);
  const map = useExerciseMap();
  const now = useNow(60_000);
  const summary = useMemo(
    () => (workouts && map ? weekSummary(workouts, toExerciseTypes(map), now) : null),
    [workouts, map, now],
  );

  if (summary === null) return null;

  const activeNames = DAY_NAMES.filter((_, i) => summary.activeDays[i]);
  const dayLabel =
    activeNames.length === 0 ? 'No workouts yet this week' : `Trained on ${activeNames.join(', ')}`;

  return (
    <section aria-labelledby="week-heading" className="flex flex-col gap-2">
      <h2
        id="week-heading"
        className="px-1 text-caption font-semibold uppercase tracking-wider text-secondary"
      >
        This week
      </h2>
      <div className="flex gap-2">
        <StatTile label="Workouts" value={String(summary.workouts)} icon="dumbbell" />
        <StatTile
          label="Volume"
          value={formatVolumeCompact(summary.volumeKg, unit)}
          detail={unit}
          icon="bolt"
        />
        <StatTile label="PRs" value={String(summary.prCount)} icon="trophy" />
      </div>
      <ul
        aria-label={dayLabel}
        className="flex justify-between rounded-card bg-surface px-3 py-2 shadow-card ring-1 ring-border/50"
      >
        {DAY_INITIALS.map((initial, i) => {
          const active = summary.activeDays[i] === true;
          const today = i === summary.todayIndex;
          return (
            <li key={DAY_NAMES[i]} className="flex flex-col items-center gap-1">
              <span
                className={`text-caption font-medium ${today ? 'text-primary' : 'text-secondary'}`}
              >
                <span aria-hidden="true">{initial}</span>
                <span className="sr-only">
                  {DAY_NAMES[i]}
                  {active ? ', trained' : ''}
                  {today ? ', today' : ''}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 items-center justify-center rounded-full ${
                  active
                    ? 'bg-gradient-accent text-on-accent shadow-glow-sm'
                    : today
                      ? 'bg-surface-2 ring-2 ring-accent'
                      : 'bg-surface-2'
                }`}
              >
                {active ? <Icon name="check" size={16} strokeWidth={3} /> : null}
              </span>
            </li>
          );
        })}
      </ul>
      {summary.workouts === 0 && (
        <p className="px-1 text-body-sm text-secondary">
          No workouts yet this week. Your first one sets the pace.
        </p>
      )}
    </section>
  );
}
