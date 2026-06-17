import type { HTMLAttributes, ReactNode } from 'react';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  selected?: boolean;
  icon?: ReactNode;
  onRemove?: () => void;
}

export function Tag({ children, selected = false, icon = null, onRemove, onClick, className = '', ...rest }: TagProps) {
  const interactive = !!onClick || !!onRemove;

  return (
    <span
      onClick={onClick}
      className={[
        'inline-flex h-[30px] items-center gap-2 whitespace-nowrap rounded-full border px-3',
        'font-sans text-sm font-medium select-none',
        'transition-colors duration-(--dur-fast)',
        interactive ? 'cursor-pointer' : 'cursor-default',
        selected
          ? 'bg-(--accent-quiet) text-lime-300 border-(--accent-quiet-border)'
          : [
              'bg-(--surface-card) text-(--text-secondary) border-(--border-subtle)',
              interactive ? 'hover:bg-(--surface-card-hover)' : '',
            ].join(' '),
        className,
      ].join(' ')}
      {...rest}
    >
      {icon && <span className="inline-flex text-[0.95em]">{icon}</span>}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Quitar"
          className="-mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full border-none bg-transparent p-0 text-current opacity-60"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      )}
    </span>
  );
}
