import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExerciseFilterBar } from '../../components/exercises/ExerciseFilterBar';
import { EmptyState } from '../../components/ui/EmptyState';
import { Header } from '../../components/ui/Header';
import { ListRow } from '../../components/ui/ListRow';
import { Toggle } from '../../components/ui/Toggle';
import { listExercises } from '../../db/repos/exercises';
import { useLiveQuery } from '../../hooks/useLiveQuery';
import { EQUIPMENT, MUSCLE_GROUPS, groupByInitial } from '../../lib/exercises';
import type { Exercise, MuscleGroup } from '../../types/domain';

const LINK_BTN =
  'inline-flex min-h-tap items-center justify-center rounded-control px-4 text-body font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';

function subtitleOf(ex: Exercise): string {
  const muscle = MUSCLE_GROUPS.find((m) => m.value === ex.muscleGroup)?.label ?? ex.muscleGroup;
  const equipment = EQUIPMENT.find((q) => q.value === ex.equipment)?.label ?? ex.equipment;
  return `${muscle} · ${equipment}`;
}

function ExerciseRow({ ex }: { ex: Exercise }) {
  return (
    <li>
      <ListRow
        to={`/exercises/${ex.id}`}
        title={ex.name}
        subtitle={subtitleOf(ex)}
        dimmed={ex.archived}
        icon="dumbbell"
        trailing={
          ex.archived ? (
            <span className="rounded-full bg-surface-3 px-2 py-0.5 text-caption font-semibold">
              Archived
            </span>
          ) : undefined
        }
      />
    </li>
  );
}

export function ExerciseList() {
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<MuscleGroup | 'all'>('all');
  const [showArchived, setShowArchived] = useState(false);

  const trimmed = query.trim();
  const exercises = useLiveQuery<Exercise[] | null>(
    () =>
      listExercises({
        includeArchived: showArchived,
        query: trimmed,
        ...(muscle === 'all' ? {} : { muscleGroup: muscle }),
      }),
    [showArchived, trimmed, muscle],
    null,
  );

  const newParams = new URLSearchParams();
  if (trimmed !== '') newParams.set('name', trimmed);
  if (muscle !== 'all') newParams.set('muscle', muscle);
  const newQuery = newParams.toString();
  const newHref = `/exercises/new${newQuery === '' ? '' : `?${newQuery}`}`;
  const filtering = trimmed !== '' || muscle !== 'all';

  let body;
  if (exercises === null) {
    body = null;
  } else if (exercises.length === 0) {
    body = filtering ? (
      <EmptyState
        title="No exercises match"
        description="Try a different search or filter."
        action={
          trimmed !== '' ? (
            <Link
              to={newHref}
              className={`${LINK_BTN} bg-gradient-accent text-on-accent shadow-glow`}
            >
              Create “{trimmed}”
            </Link>
          ) : undefined
        }
      />
    ) : (
      <EmptyState
        title="No exercises yet"
        description="Create your first exercise."
        action={
          <Link
            to={newHref}
            className={`${LINK_BTN} bg-gradient-accent text-on-accent shadow-glow`}
          >
            New exercise
          </Link>
        }
      />
    );
  } else if (trimmed !== '') {
    body = (
      <ul className="mx-4 divide-y divide-border/60 overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-border/50">
        {exercises.map((ex) => (
          <ExerciseRow key={ex.id} ex={ex} />
        ))}
      </ul>
    );
  } else {
    body = (
      <div className="flex flex-col gap-3 px-4 pb-4">
        {groupByInitial(exercises).map((group) => (
          <section key={group.letter} aria-label={`Exercises ${group.letter}`}>
            <h2 className="px-1 pb-1 font-display text-title font-bold leading-none tracking-wide text-secondary">
              {group.letter}
            </h2>
            <ul className="divide-y divide-border/60 overflow-hidden rounded-card bg-surface shadow-card ring-1 ring-border/50">
              {group.items.map((ex) => (
                <ExerciseRow key={ex.id} ex={ex} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    );
  }

  return (
    <>
      <Header
        title="Exercises"
        right={
          <Link to="/exercises/new" className={`${LINK_BTN} text-accent`}>
            + New
          </Link>
        }
      />
      <div className="flex flex-col gap-2 px-4 py-3">
        <ExerciseFilterBar query={query} onQuery={setQuery} muscle={muscle} onMuscle={setMuscle} />
        <Toggle label="Show archived" checked={showArchived} onChange={setShowArchived} />
      </div>
      {body}
    </>
  );
}
