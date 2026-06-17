import { useId, useState, type TextareaHTMLAttributes } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  maxLength?: number;
}

export function Textarea({
  label,
  hint,
  error,
  maxLength,
  rows = 4,
  value,
  defaultValue,
  onChange,
  id,
  className = '',
  ...rest
}: TextareaProps) {
  const [internal, setInternal] = useState(typeof defaultValue === 'string' ? defaultValue : '');
  const reactId = useId();
  const inputId = id || reactId;
  const val = value !== undefined ? value : internal;
  const count = typeof val === 'string' ? val.length : 0;

  const borderClass = error
    ? 'border-(--danger-500)'
    : 'border-(--border-default) focus:border-(--border-focus) focus:shadow-[var(--focus-ring)]';

  return (
    <div className={['flex flex-col gap-2', className].join(' ')}>
      {label && (
        <label htmlFor={inputId} className="font-sans text-sm font-medium text-(--text-secondary)">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        value={val}
        maxLength={maxLength}
        onChange={(e) => {
          if (value === undefined) setInternal(e.target.value);
          onChange?.(e);
        }}
        className={[
          'w-full resize-y rounded-md border bg-(--surface-inset) p-3 outline-none',
          'font-sans text-sm leading-(--leading-relaxed) text-(--text-strong)',
          'transition-[border-color,box-shadow] duration-(--dur-fast)',
          borderClass,
        ].join(' ')}
        {...rest}
      />
      <div className="flex justify-between gap-3">
        <span className={['text-xs', error ? 'text-(--danger-500)' : 'text-(--text-faint)'].join(' ')}>
          {error || hint}
        </span>
        {maxLength && (
          <span
            className={[
              'font-mono text-xs',
              count > maxLength * 0.9 ? 'text-(--warning-500)' : 'text-(--text-faint)',
            ].join(' ')}
          >
            {count}/{maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
