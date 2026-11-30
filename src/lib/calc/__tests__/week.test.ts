import { describe, expect, it } from 'vitest';
import type { ExerciseType, Workout } from '../../../types/domain';
import { weekStart, weekSummary } from '../week';
import { mkEx, mkSet, mkWorkout } from './fixtures';

const types = new Map<string, ExerciseType>([['bench', 'weight_reps']]);

// 2026-11-18 is a Wednesday.
const WED = new Date(2026, 10, 18, 15, 0).getTime();

const at = (id: string, d: number, h: number, sets = [mkSet('s', { weightKg: 100, reps: 5 })]) =>
  mkWorkout(id, [mkEx('e', 'bench', sets)], { startedAt: new Date(2026, 10, d, h).getTime() });

describe('weekStart', () => {
  it('returns local Monday midnight for a midweek date', () => {
    expect(weekStart(WED)).toBe(new Date(2026, 10, 16).getTime());
  });

  it('treats Sunday as the last day of the week', () => {
    expect(weekStart(new Date(2026, 10, 22, 23, 59).getTime())).toBe(
      new Date(2026, 10, 16).getTime(),
    );
  });

  it('treats Monday 00:00 as the first instant of the week', () => {
    expect(weekStart(new Date(2026, 10, 16, 0, 0).getTime())).toBe(
      new Date(2026, 10, 16).getTime(),
    );
  });
});

describe('weekSummary', () => {
  it('is empty with no workouts', () => {
    const s = weekSummary([], types, WED);
    expect(s).toEqual({
      workouts: 0,
      volumeKg: 0,
      prCount: 0,
      activeDays: [false, false, false, false, false, false, false],
      todayIndex: 2,
    });
  });

  it('sums workouts, volume and PRs for the current week only', () => {
    const list: Workout[] = [
      at('mon', 16, 9),
      at('wed', 18, 8, [mkSet('a', { weightKg: 100, reps: 5, isPR: true })]),
      at('prevSun', 15, 20),
      at('nextMon', 23, 7),
    ];
    const s = weekSummary(list, types, WED);
    expect(s.workouts).toBe(2);
    expect(s.volumeKg).toBe(1000);
    expect(s.prCount).toBe(1);
    expect(s.activeDays).toEqual([true, false, true, false, false, false, false]);
  });

  it('ignores in-progress workouts', () => {
    const ip: Workout = { ...at('ip', 17, 10), status: 'in_progress' };
    expect(weekSummary([ip], types, WED).workouts).toBe(0);
  });

  it('excludes warm-up sets from volume', () => {
    const w = at('w', 17, 10, [
      mkSet('a', { weightKg: 100, reps: 5 }),
      mkSet('b', { weightKg: 200, reps: 5, type: 'warmup' }),
    ]);
    expect(weekSummary([w], types, WED).volumeKg).toBe(500);
  });

  it('counts several workouts on one day once in activeDays', () => {
    const s = weekSummary([at('a', 17, 7), at('b', 17, 19)], types, WED);
    expect(s.workouts).toBe(2);
    expect(s.activeDays.filter(Boolean)).toHaveLength(1);
  });

  it('puts Sunday workouts on index 6', () => {
    const s = weekSummary([at('sun', 22, 12)], types, WED);
    expect(s.activeDays[6]).toBe(true);
  });
});
