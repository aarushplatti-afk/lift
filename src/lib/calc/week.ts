import type { Workout } from '../../types/domain';
import { workoutStats } from './history';
import type { ExerciseTypes } from './volume';

export interface WeekSummary {
  workouts: number;
  volumeKg: number;
  prCount: number;
  /** Monday-first flags, true when at least one workout was completed that local day. */
  activeDays: boolean[];
  /** Monday-first index (0-6) of the local day containing `now`. */
  todayIndex: number;
}

const DAYS_IN_WEEK = 7;

function startOfLocalDay(ms: number): Date {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Local-time Monday 00:00 of the week containing `now`. */
export function weekStart(now: number): number {
  const day = startOfLocalDay(now);
  const sinceMonday = (day.getDay() + 6) % DAYS_IN_WEEK;
  return new Date(day.getFullYear(), day.getMonth(), day.getDate() - sinceMonday).getTime();
}

export function weekSummary(
  workouts: readonly Workout[],
  types: ExerciseTypes,
  now: number,
): WeekSummary {
  const start = new Date(weekStart(now));
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + DAYS_IN_WEEK);
  const activeDays: boolean[] = Array.from({ length: DAYS_IN_WEEK }, () => false);
  let count = 0;
  let volumeKg = 0;
  let prCount = 0;
  for (const w of workouts) {
    if (w.status !== 'completed') continue;
    if (w.startedAt < start.getTime() || w.startedAt >= end.getTime()) continue;
    const stats = workoutStats(w, types);
    count += 1;
    volumeKg += stats.volumeKg;
    prCount += stats.prCount;
    const dayIndex = (new Date(w.startedAt).getDay() + 6) % DAYS_IN_WEEK;
    activeDays[dayIndex] = true;
  }
  return {
    workouts: count,
    volumeKg,
    prCount,
    activeDays,
    todayIndex: (new Date(now).getDay() + 6) % DAYS_IN_WEEK,
  };
}
