import { useEffect, useRef, useState } from 'react';
import { Icon } from '../ui/Icon';
import { NumberInput } from '../ui/NumberInput';
import { formatWeight } from '../../lib/format';
import { fromDisplayInput } from '../../lib/units';
import { formatDurationInput, parseDurationInput } from '../../lib/duration';
import {
  REPS_SOFT_CAP,
  WEIGHT_SOFT_CAP,
  softWarnings,
  type CompleteResult,
  type InvalidField,
} from '../../lib/calc/validation';
import type { SetPatch } from '../../lib/workoutOps';
import type { ExerciseType, SetType, Unit, WorkoutSet } from '../../types/domain';
import { SET_COL, SET_ROW_LAYOUT } from './setColumns';

interface SetRowBaseProps {
  set: WorkoutSet;
  index: number;
  type: ExerciseType;
  unit: Unit;
  onChange: (patch: SetPatch) => void;
  onBadge: () => void;
  badge: string;
}

interface WorkoutModeProps extends SetRowBaseProps {
  mode?: 'workout';
  onToggle: () => CompleteResult;
  previousText: string;
  onFillPrevious?: () => void;
}

interface TemplateModeProps extends SetRowBaseProps {
  mode: 'template';
}

type SetRowProps = WorkoutModeProps | TemplateModeProps;

const TYPE_SUFFIX: Record<SetType, string> = {
  normal: '',
  warmup: ', warm-up',
  drop: ', drop set',
  failure: ', failure',
};

const INVALID_MESSAGE: Record<InvalidField, string> = {
  weight: 'Enter a weight',
  reps: 'Enter reps',
  duration: 'Enter a time',
};

const SHAKE_MS = 400;
const ANNOUNCE_MS = 3000;

function parseReps(raw: string): number | undefined {
  return /^\d+$/.test(raw) ? Number(raw) : undefined;
}

export function SetRow(props: SetRowProps) {
  const { set, index, type, unit, onChange, onBadge, badge } = props;
  const template = props.mode === 'template';
  const n = index + 1;
  const weightRef = useRef<HTMLInputElement>(null);
  const repsRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);
  const [shaking, setShaking] = useState(false);
  const [popping, setPopping] = useState(false);
  const [invalidField, setInvalidField] = useState<InvalidField | null>(null);
  const [message, setMessage] = useState('');
  const shakeTimer = useRef<number>();
  const announceTimer = useRef<number>();

  useEffect(
    () => () => {
      window.clearTimeout(shakeTimer.current);
      window.clearTimeout(announceTimer.current);
    },
    [],
  );

  const usesWeight = type === 'weight_reps' || type === 'weighted_bodyweight';
  const usesReps = type !== 'duration';
  const targetPrefix = template ? 'Target ' : '';
  const weightLabel = `${targetPrefix}${
    type === 'weighted_bodyweight'
      ? template
        ? 'added weight'
        : 'Added weight'
      : template
        ? 'weight'
        : 'Weight'
  }`;

  const change = (patch: SetPatch) => {
    setInvalidField(null);
    onChange(patch);
  };

  const handleToggle = () => {
    if (props.mode === 'template') return;
    const result = props.onToggle();
    if (result.ok) {
      setInvalidField(null);
      setPopping(result.completed);
      return;
    }
    setInvalidField(result.field);
    setShaking(true);
    window.clearTimeout(shakeTimer.current);
    shakeTimer.current = window.setTimeout(() => {
      setShaking(false);
    }, SHAKE_MS);
    setMessage(INVALID_MESSAGE[result.field]);
    window.clearTimeout(announceTimer.current);
    announceTimer.current = window.setTimeout(() => {
      setMessage('');
    }, ANNOUNCE_MS);
    const target =
      result.field === 'weight' ? weightRef : result.field === 'reps' ? repsRef : timeRef;
    target.current?.focus();
  };

  const warnings = softWarnings(set, type, unit);
  const done = !template && set.completed;

  return (
    <div
      role="group"
      aria-label={`Set ${n}`}
      className={`rounded-control px-1 transition-colors motion-safe:duration-base ${done ? 'bg-accent-tint' : ''} ${
        shaking
          ? 'motion-safe:animate-shake motion-reduce:outline motion-reduce:outline-2 motion-reduce:outline-danger'
          : ''
      }`}
    >
      <div className={`${SET_ROW_LAYOUT} min-h-[52px]`}>
        <button
          type="button"
          aria-label={`Set ${n} options${TYPE_SUFFIX[set.type]}`}
          onClick={onBadge}
          className="-mx-1.5 flex h-11 w-11 shrink-0 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-3 text-body-sm font-semibold tabular-nums text-primary">
            {badge}
          </span>
        </button>
        {props.mode === 'template' ? (
          <span className={SET_COL.previous} aria-hidden="true" />
        ) : props.onFillPrevious ? (
          <button
            type="button"
            aria-label={`Use previous: ${props.previousText}`}
            onClick={props.onFillPrevious}
            className={`${SET_COL.previous} min-h-tap truncate rounded-control text-center text-body-sm tabular-nums text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent`}
          >
            {props.previousText}
          </button>
        ) : (
          <span
            className={`${SET_COL.previous} truncate text-center text-body-sm tabular-nums text-secondary`}
          >
            {props.previousText}
          </span>
        )}
        {usesWeight && (
          <NumberInput
            ref={weightRef}
            aria-label={`${weightLabel} (${unit}) set ${n}`}
            mode="decimal"
            value={set.weightKg}
            format={(kg) => formatWeight(kg, unit)}
            parse={(raw) => fromDisplayInput(raw, unit)}
            onCommit={(v) => {
              change({ weightKg: v ?? null });
            }}
            invalid={invalidField === 'weight'}
            maxLength={7}
            className={`${SET_COL.weight} ${done ? 'opacity-70' : ''}`}
          />
        )}
        {usesReps && (
          <NumberInput
            ref={repsRef}
            aria-label={`${targetPrefix}${template ? 'reps' : 'Reps'} set ${n}`}
            mode="integer"
            value={set.reps}
            format={String}
            parse={parseReps}
            onCommit={(v) => {
              change({ reps: v ?? null });
            }}
            invalid={invalidField === 'reps'}
            maxLength={4}
            className={`${SET_COL.reps} ${done ? 'opacity-70' : ''}`}
          />
        )}
        {type === 'duration' && (
          <NumberInput
            ref={timeRef}
            aria-label={`${targetPrefix}${template ? 'time' : 'Time'} set ${n}`}
            mode="duration"
            value={set.durationSec}
            format={formatDurationInput}
            parse={parseDurationInput}
            onCommit={(v) => {
              change({ durationSec: v ?? null });
            }}
            invalid={invalidField === 'duration'}
            maxLength={8}
            placeholder="0:00"
            className={`${SET_COL.time} ${done ? 'opacity-70' : ''}`}
          />
        )}
        {props.mode !== 'template' && (
          <button
            type="button"
            aria-label={`Complete set ${n}`}
            aria-pressed={done}
            onClick={handleToggle}
            className={`${SET_COL.check} flex h-11 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent`}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors motion-safe:duration-fast ${
                done
                  ? `border-transparent bg-gradient-accent text-on-accent shadow-glow-sm ${
                      popping ? 'motion-safe:animate-pop' : ''
                    }`
                  : 'border-secondary/50 bg-surface-2 text-secondary'
              }`}
            >
              <Icon name="check" size={20} strokeWidth={3} />
            </span>
          </button>
        )}
      </div>
      {warnings.includes('weight_high') && (
        <p className="pb-1 text-caption text-warning">
          Over {WEIGHT_SOFT_CAP} {unit}. Check for a typo.
        </p>
      )}
      {warnings.includes('reps_high') && (
        <p className="pb-1 text-caption text-warning">
          Over {REPS_SOFT_CAP} reps. Check for a typo.
        </p>
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {message}
      </span>
    </div>
  );
}
