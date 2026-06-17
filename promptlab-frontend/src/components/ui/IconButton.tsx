import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type IconButtonVariant = 'primary' | 'secondary' | 'ghost';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  children: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  active?: boolean;
}

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  primary: 'bg-lime-500 text-(--text-on-lime) shadow-[var(--glow-sm)] hover:bg-lime-400',
  secondary:
    'bg-transparent text-(--text-strong) border border-(--border-default) hover:bg-(--surface-card-hover)',
  ghost: 'bg-transparent text-(--text-secondary) hover:bg-(--surface-card)',
};

const ACTIVE_GHOST = 'bg-(--accent-quiet) text-(--accent)';

export function IconButton({
  children,
  variant = 'ghost',
  size = 'md',
  active = false,
  disabled = false,
  className = '',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={[
        'inline-flex flex-none items-center justify-center rounded-md border border-transparent',
        'transition-colors duration-(--dur-fast) ease-(--ease-out)',
        'disabled:opacity-45 disabled:cursor-not-allowed',
        SIZE_CLASSES[size],
        variant === 'ghost' && active ? ACTIVE_GHOST : VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
