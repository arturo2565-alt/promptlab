import { useId, type ReactNode, type SelectHTMLAttributes } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  options?: SelectOption[] | null;
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-(--control-h-sm)',
  md: 'h-(--control-h-md)',
  lg: 'h-(--control-h-lg)',
};

const CARET =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%238B9A8F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E";

export function Select({
  label,
  hint,
  error,
  options = null,
  size = 'md',
  children,
  id,
  className = '',
  ...rest
}: SelectProps) {
  const reactId = useId();
  const inputId = id || reactId;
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
      <select
        id={inputId}
        className={[
          'cursor-pointer appearance-none rounded-md border bg-(--surface-inset) pl-3 pr-8 outline-none',
          'font-sans text-sm text-(--text-strong)',
          'transition-[border-color,box-shadow] duration-(--dur-fast)',
          SIZE_CLASSES[size],
          borderClass,
        ].join(' ')}
        style={{ backgroundImage: `url("${CARET}")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
        {...rest}
      >
        {options ? options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>) : children}
      </select>
      {(error || hint) && (
        <span className={['text-xs', error ? 'text-(--danger-500)' : 'text-(--text-faint)'].join(' ')}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
