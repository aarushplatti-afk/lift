import { useId } from 'react';
import { FIELD_BASE, fieldBorder } from './fieldStyles';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}

export function SearchInput({ value, onChange, label, placeholder }: SearchInputProps) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Icon
          name="search"
          size={20}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
        />
        <input
          id={id}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value);
          }}
          className={`${FIELD_BASE} min-h-tap w-full appearance-none pl-10 pr-12 ${fieldBorder(false)} [&::-webkit-search-cancel-button]:appearance-none`}
        />
        {value !== '' && (
          <IconButton
            aria-label="Clear search"
            className="absolute right-0 top-0"
            onClick={() => {
              onChange('');
            }}
          >
            <span aria-hidden="true">×</span>
          </IconButton>
        )}
      </div>
    </div>
  );
}
