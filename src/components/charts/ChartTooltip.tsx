export interface TooltipText {
  title: string;
  value: string;
  detail?: string;
}

interface ChartTooltipProps<D> {
  active?: boolean;
  payload?: readonly { payload?: unknown }[];
  isDatum: (v: unknown) => v is D;
  render: (d: D) => TooltipText;
}

export function ChartTooltip<D>({ active, payload, isDatum, render }: ChartTooltipProps<D>) {
  const first = payload?.[0]?.payload;
  if (!active || !isDatum(first)) return null;
  const text = render(first);
  return (
    <div className="rounded-control bg-surface-3/90 bg-gradient-to-b from-white/5 to-transparent px-3 py-2 shadow-raised ring-1 ring-border">
      <p className="text-caption font-medium uppercase tracking-wider text-secondary">
        {text.title}
      </p>
      <p className="font-display text-title-sm font-bold tabular-nums text-primary">{text.value}</p>
      {text.detail ? (
        <p className="text-caption tabular-nums text-secondary">{text.detail}</p>
      ) : null}
    </div>
  );
}
