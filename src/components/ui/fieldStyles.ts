export const FIELD_BASE =
  'rounded-control border bg-surface-2 text-[max(16px,1rem)] text-primary placeholder:text-secondary transition-colors motion-safe:duration-fast focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';

export function fieldBorder(invalid: boolean): string {
  return invalid ? 'border-danger' : 'border-border/70';
}
