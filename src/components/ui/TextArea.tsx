import { useId } from 'react';
import { FIELD_BASE, fieldBorder } from './fieldStyles';
import type { TextareaHTMLAttributes } from 'react';

interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  label: string;
  error?: string;
}

export function TextArea({ label, error, className = '', ...rest }: TextAreaProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-body-sm font-medium text-secondary">
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={error !== undefined}
        aria-describedby={error !== undefined ? errorId : undefined}
        className={`${FIELD_BASE} min-h-[96px] px-3 py-2 ${fieldBorder(error !== undefined)} ${className}`}
        {...rest}
      />
      <div className="flex justify-between gap-2">
        {error !== undefined ? (
          <p id={errorId} role="alert" className="text-body-sm text-danger">
            {error}
          </p>
        ) : (
          <span />
        )}
        {rest.maxLength !== undefined && typeof rest.value === 'string' && (
          <span className="text-caption tabular-nums text-secondary">
            {rest.value.length}/{rest.maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
