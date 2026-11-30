import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../components/ui/EmptyState';
import { Header } from '../../components/ui/Header';
import { Icon } from '../../components/ui/Icon';
import { TrophyIcon } from '../../components/workout/TrophyIcon';
import { listCompletedWorkouts } from '../../db/repos/workouts';
import { useLiveQuery } from '../../hooks/useLiveQuery';
import { groupByMonth, workoutStats } from '../../lib/calc/history';
import type { ExerciseTypes } from '../../lib/calc/volume';
import { formatDurationShort, formatVolume, formatWorkoutDate } from '../../lib/format';
import { useSettingsStore } from '../../store/settings';
import type { Unit, Workout } from '../../types/domain';
import { toExerciseTypes, useExerciseMap } from '../WorkoutTab/useExerciseMap';

interface RowProps {
  workout: Workout;
  types: ExerciseTypes;
  unit: Unit;
}

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

function HistoryRow({ workout, types, unit }: RowProps) {
  const stats = workoutStats(workout, types);
  const date = formatWorkoutDate(workout.startedAt);
  const duration = stats.durationMs === undefined ? '—' : formatDurationShort(stats.durationMs);
  const count = stats.exerciseCount;
  const prLabel =
    stats.prCount > 0 ? `, ${String(stats.prCount)} ${plural(stats.prCount, 'PR', 'PRs')}` : '';
  const volumeLabel = stats.volumeKg > 0 ? `, ${formatVolume(stats.volumeKg, unit)}` : '';
  return (
    <li>
      <Link
        to={`/history/${workout.id}`}
        aria-label={`${workout.name}, ${date}${prLabel}${volumeLabel}`}
        className="flex min-h-[72px] flex-col justify-center gap-1 rounded-card bg-surface px-4 py-3 shadow-card ring-1 ring-border/50 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent active:bg-surface-2 motion-safe:active:scale-[0.99]"
      >
        <span className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-body font-semibold">{workout.name}</span>
          {stats.prCount > 0 ? (
            <span
              role="img"
              aria-label={`${String(stats.prCount)} ${plural(stats.prCount, 'personal record', 'personal records')}`}
              className="flex shrink-0 items-center gap-1 rounded-full bg-pr-gold/15 px-2 py-0.5 text-caption font-semibold tabular-nums text-pr-gold"
            >
              <TrophyIcon size={14} />
              {stats.prCount > 1 ? `${String(stats.prCount)} PRs` : 'PR'}
            </span>
          ) : null}
        </span>
        <span className="flex items-center gap-1.5 text-body-sm tabular-nums text-secondary">
          <Icon name="timer" size={16} className="shrink-0" />
          <span>
            {date} · {duration}
          </span>
        </span>
        <span className="flex items-center gap-1.5 text-body-sm tabular-nums text-secondary">
          <Icon name="bolt" size={16} className="shrink-0" />
          <span>
            {stats.volumeKg > 0 ? `${formatVolume(stats.volumeKg, unit)} · ` : ''}
            {count} {plural(count, 'exercise', 'exercises')}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function HistoryList() {
  const unit = useSettingsStore((s) => s.settings.unit);
  const workouts = useLiveQuery<Workout[] | null>(() => listCompletedWorkouts(), [], null);
  const exerciseMap = useExerciseMap();
  const groups = useMemo(() => (workouts === null ? null : groupByMonth(workouts)), [workouts]);
  const types = useMemo(
    () => (exerciseMap === null ? null : toExerciseTypes(exerciseMap)),
    [exerciseMap],
  );

  if (groups === null || types === null) return null;

  return (
    <>
      <Header title="History" />
      {groups.length === 0 ? (
        <EmptyState
          title="No workouts yet"
          description="Your finished workouts will show up here."
        />
      ) : (
        <main className="flex flex-col gap-2 px-4 pb-4">
          {groups.map((g) => (
            <section key={g.key} aria-labelledby={`month-${g.key}`}>
              <h2
                id={`month-${g.key}`}
                className="px-1 pb-2 pt-4 font-display text-title font-bold uppercase leading-none tracking-wide"
              >
                {g.label}
              </h2>
              <ul className="flex flex-col gap-2">
                {g.workouts.map((w) => (
                  <HistoryRow key={w.id} workout={w} types={types} unit={unit} />
                ))}
              </ul>
            </section>
          ))}
        </main>
      )}
    </>
  );
}
