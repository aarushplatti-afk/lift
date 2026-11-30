import { useId } from 'react';
import { FIELD_BASE, fieldBorder } from './fieldStyles';
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  label: string;
  error?: string;
}

export function Select({ label, error, className = '', children, ...rest }: SelectProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-body-sm font-medium text-secondary">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error !== undefined}
        aria-describedby={error !== undefined ? errorId : undefined}
        className={`${FIELD_BASE} min-h-tap px-3 ${fieldBorder(error !== undefined)} ${className}`}
        {...rest}
      >
        {children}
      </select>
      {error !== undefined && (
        <p id={errorId} role="alert" className="text-body-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
