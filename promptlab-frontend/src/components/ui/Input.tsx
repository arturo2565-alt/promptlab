import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  iconLeft?: ReactNode;
  mono?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-(--control-h-sm)',
  md: 'h-(--control-h-md)',
  lg: 'h-(--control-h-lg)',
};

export function Input({
  label,
  hint,
  error,
  iconLeft = null,
  mono = false,
  size = 'md',
  id,
  className = '',
  ...rest
}: InputProps) {
  const reactId = useId();
  const inputId = id || reactId;
  const borderClass = error
    ? 'border-(--danger-500)'
    : 'border-(--border-default) focus-within:border-(--border-focus) focus-within:shadow-[var(--focus-ring)]';

  return (
    <div className={['flex flex-col gap-2', className].join(' ')}>
      {label && (
        <label htmlFor={inputId} className="font-sans text-sm font-medium text-(--text-secondary)">
          {label}
        </label>
      )}
      <div
        className={[
          'flex items-center gap-2 rounded-md border bg-(--surface-inset) px-3',
          'transition-[border-color,box-shadow] duration-(--dur-fast)',
          SIZE_CLASSES[size],
          borderClass,
        ].join(' ')}
      >
        {iconLeft && <span className="inline-flex text-(--text-faint)">{iconLeft}</span>}
        <input
          id={inputId}
          className={[
            'min-w-0 flex-1 h-full bg-transparent border-none outline-none text-sm text-(--text-strong)',
            mono ? 'font-mono' : 'font-sans',
          ].join(' ')}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <span className={['text-xs', error ? 'text-(--danger-500)' : 'text-(--text-faint)'].join(' ')}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
