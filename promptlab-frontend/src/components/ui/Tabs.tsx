import { useState, type ReactNode } from 'react';

export interface TabItem {
  value: string;
  label: string;
  count?: number;
  icon?: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'pill';
  className?: string;
}

export function Tabs({ items, value, defaultValue, onChange, variant = 'underline', className = '' }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  if (variant === 'pill') {
    return (
      <div className={['inline-flex gap-1 rounded-md border border-(--border-subtle) bg-(--surface-inset) p-1', className].join(' ')}>
        {items.map((it) => {
          const on = it.value === active;
          return (
            <button
              key={it.value}
              type="button"
              onClick={() => select(it.value)}
              className={[
                'inline-flex h-8 items-center gap-2 rounded-sm border-none px-3 font-sans text-sm font-medium',
                'transition-colors duration-(--dur-fast)',
                on ? 'bg-(--surface-card-hover) text-(--text-strong) shadow-[var(--shadow-sm)]' : 'bg-transparent text-(--text-muted)',
              ].join(' ')}
            >
              {it.icon}
              {it.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div role="tablist" className={['flex gap-5 border-b border-(--border-subtle)', className].join(' ')}>
      {items.map((it) => {
        const on = it.value === active;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => select(it.value)}
            className={[
              'mb-[-1px] inline-flex items-center gap-2 border-0 border-b-2 bg-transparent py-3',
              'font-sans text-sm font-semibold transition-colors duration-(--dur-fast)',
              on ? 'border-lime-500 text-(--text-strong)' : 'border-transparent text-(--text-muted)',
            ].join(' ')}
          >
            {it.icon}
            {it.label}
            {it.count != null && (
              <span
                className={[
                  'rounded-full px-[7px] py-px font-mono text-[0.75rem]',
                  on ? 'bg-(--accent-quiet) text-lime-500' : 'bg-ink-750 text-(--text-faint)',
                ].join(' ')}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
