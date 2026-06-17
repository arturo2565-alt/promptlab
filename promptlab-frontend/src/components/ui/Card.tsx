import type { HTMLAttributes } from 'react';

export type CardVariant = 'default' | 'elevated' | 'outline' | 'glow';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'bg-(--surface-card) border border-(--border-subtle)',
  elevated: 'bg-(--surface-card) border border-(--border-subtle) shadow-[var(--shadow-lg)]',
  outline: 'bg-transparent border border-(--border-default)',
  glow: 'bg-(--surface-card) border border-(--accent-quiet-border) shadow-[var(--glow-md)]',
};

export function Card({
  children,
  variant = 'default',
  interactive = false,
  className = '',
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        'rounded-lg p-6 transition-[transform,box-shadow,border-color] duration-(--dur-base) ease-(--ease-out)',
        interactive
          ? 'cursor-pointer hover:-translate-y-[3px] hover:border-(--border-strong) hover:shadow-[var(--shadow-lg)]'
          : 'cursor-default',
        VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
