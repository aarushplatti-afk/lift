import { useRef } from 'react';
import type { KeyboardEvent } from 'react';

interface Option<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.findIndex((o) => o.value === value);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % options.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
      next = (index - 1 + options.length) % options.length;
    else return;
    e.preventDefault();
    const opt = options[next];
    if (opt) onChange(opt.value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative flex rounded-control bg-surface-2 p-1 ring-1 ring-inset ring-border/60"
    >
      {selectedIndex >= 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-[10px] bg-gradient-accent shadow-glow-sm motion-safe:transition-transform motion-safe:duration-base motion-safe:ease-out-expo"
          style={{
            width: `calc((100% - 0.5rem) / ${String(options.length)})`,
            transform: `translateX(${String(selectedIndex * 100)}%)`,
          }}
        />
      )}
      {options.map((opt, i) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => {
              onChange(opt.value);
            }}
            onKeyDown={(e) => {
              onKeyDown(e, i);
            }}
            className={`relative min-h-tap flex-1 rounded-[10px] px-3 text-body font-semibold transition-colors motion-safe:duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
              selected ? 'text-on-accent' : 'text-secondary'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
