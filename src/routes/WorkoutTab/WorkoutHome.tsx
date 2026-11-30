import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SyncIndicator } from '../../components/SyncIndicator';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Dialog } from '../../components/ui/Dialog';
import { Header } from '../../components/ui/Header';
import { IconButton } from '../../components/ui/IconButton';
import { useToastStore } from '../../components/ui/toastStore';
import { ensureBackupTracking } from '../../db/repos/meta';
import { discardWorkout, observeOtherInProgress } from '../../db/repos/workouts';
import { useNow } from '../../hooks/useNow';
import { elapsedMs } from '../../lib/calc/duration';
import { formatElapsed, greetingFor } from '../../lib/format';
import { useActiveWorkoutStore } from '../../store/activeWorkout';
import type { Workout } from '../../types/domain';
import { BackupNudgeCard } from './BackupNudgeCard';
import { WeekStrip } from './WeekStrip';
import { TemplateList } from './Templates/TemplateList';
import { Icon } from '../../components/ui/Icon';

function ActiveWorkoutBanner({ startedAt }: { startedAt: number }) {
  const navigate = useNavigate();
  const now = useNow();
  return (
    <button
      type="button"
      onClick={() => {
        navigate('/workout/active');
      }}
      className="flex min-h-[72px] w-full items-center justify-between gap-3 rounded-xl2 bg-gradient-accent px-5 py-3 text-left text-on-accent shadow-glow transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:active:scale-[0.99]"
    >
      <span className="flex flex-col">
        <span className="text-body-sm font-semibold">Workout in progress</span>
        <span className="font-display text-stat font-bold leading-none tabular-nums">
          {formatElapsed(elapsedMs(startedAt, now))}
        </span>
      </span>
      <span className="flex items-center text-body font-semibold">
        Resume
        <Icon name="chevron-right" size={22} strokeWidth={2.25} />
      </span>
    </button>
  );
}

function useOtherInProgress(): Workout[] {
  const [rows, setRows] = useState<Workout[]>([]);
  useEffect(() => {
    const sub = observeOtherInProgress().subscribe({ next: setRows, error: () => undefined });
    return () => {
      sub.unsubscribe();
    };
  }, []);
  return rows;
}

function startedLabel(ms: number): string {
  return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function RemoteWorkoutRow({ workout, onDiscard }: { workout: Workout; onDiscard: () => void }) {
  return (
    <div className="flex min-h-[56px] items-center gap-3 rounded-card bg-surface px-4 py-2 shadow-card ring-1 ring-border/50">
      <div className="min-w-0 flex-1">
        <p className="text-body font-medium">In progress on another device</p>
        <p className="truncate text-body-sm text-secondary">
          {`${workout.name} · started ${startedLabel(workout.startedAt)}`}
        </p>
      </div>
      <Button variant="secondary" aria-label={`Discard ${workout.name}`} onClick={onDiscard}>
        Discard
      </Button>
    </div>
  );
}

export function WorkoutHome() {
  const navigate = useNavigate();
  const status = useActiveWorkoutStore((s) => s.status);
  const workout = useActiveWorkoutStore((s) => s.workout);
  const start = useActiveWorkoutStore((s) => s.start);
  const others = useOtherInProgress();
  const [starting, setStarting] = useState(false);
  const [greeting] = useState(() => greetingFor(new Date().getHours()));
  const [pendingDiscard, setPendingDiscard] = useState<Workout | null>(null);

  useEffect(() => {
    ensureBackupTracking(Date.now()).catch(() => undefined);
  }, []);

  const handleStart = async () => {
    setStarting(true);
    try {
      await start();
      navigate('/workout/active');
    } catch {
      useToastStore.getState().show({ message: 'Couldn’t start the workout. Try again.' });
    } finally {
      setStarting(false);
    }
  };

  const confirmDiscard = async () => {
    const target = pendingDiscard;
    setPendingDiscard(null);
    if (!target) return;
    try {
      await discardWorkout(target.id);
    } catch {
      useToastStore.getState().show({ message: 'Couldn’t discard the workout. Try again.' });
    }
  };

  return (
    <>
      <Header
        title="Workout"
        right={
          <div className="flex items-center">
            <SyncIndicator />
            <IconButton
              aria-label="Settings"
              onClick={() => {
                navigate('/settings');
              }}
            >
              <Icon name="settings" />
            </IconButton>
          </div>
        }
      />
      <main className="flex flex-col gap-4 px-4 py-4">
        {workout ? (
          <ActiveWorkoutBanner startedAt={workout.startedAt} />
        ) : (
          <Card variant="hero" className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-body-sm font-medium text-secondary">{greeting}</p>
              <p className="font-display text-hero font-bold uppercase tracking-wide">
                Ready to lift?
              </p>
            </div>
            <Button
              size="lg"
              fullWidth
              disabled={starting || status === 'loading'}
              onClick={() => {
                void handleStart();
              }}
            >
              <Icon name="play" size={20} />
              Start Empty Workout
            </Button>
          </Card>
        )}
        {others.map((w) => (
          <RemoteWorkoutRow
            key={w.id}
            workout={w}
            onDiscard={() => {
              setPendingDiscard(w);
            }}
          />
        ))}
        <WeekStrip />
        <BackupNudgeCard />
        <TemplateList />
      </main>
      <Dialog
        open={pendingDiscard !== null}
        title="Discard this workout?"
        onClose={() => {
          setPendingDiscard(null);
        }}
      >
        <p className="mb-4 text-body-sm text-secondary">
          {
            "It will be deleted on all your devices. If it's still open on the other device, it will come back the next time that device saves."
          }
        </p>
        <div className="flex flex-col gap-2">
          <Button
            variant="danger"
            fullWidth
            onClick={() => {
              void confirmDiscard();
            }}
          >
            Discard workout
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => {
              setPendingDiscard(null);
            }}
          >
            Cancel
          </Button>
        </div>
      </Dialog>
    </>
  );
}
