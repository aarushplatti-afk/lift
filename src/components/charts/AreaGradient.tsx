interface AreaGradientProps {
  id: string;
}

export function AreaGradient({ id }: AreaGradientProps) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" style={{ stopColor: 'rgb(var(--color-accent))', stopOpacity: 0.34 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(var(--color-accent))', stopOpacity: 0 }} />
      </linearGradient>
    </defs>
  );
}
