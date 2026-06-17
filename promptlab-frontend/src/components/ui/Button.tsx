import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  full?: boolean;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-(--control-h-sm) px-3 text-sm',
  md: 'h-(--control-h-md) px-5 text-sm',
  lg: 'h-(--control-h-lg) px-6 text-base',
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-lime-500 text-(--text-on-lime) shadow-[var(--glow-sm)] hover:bg-lime-400 hover:shadow-[var(--glow-md)] active:bg-lime-600',
  secondary:
    'bg-transparent text-(--text-strong) border border-(--border-default) hover:bg-(--surface-card-hover) hover:border-(--border-strong)',
  ghost: 'bg-transparent text-(--text-secondary) hover:bg-(--surface-card)',
  danger: 'bg-(--danger-500) text-[#2A0A0A] font-bold hover:bg-[#FF8080]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  loading = false,
  full = false,
  disabled = false,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-[-0.01em]',
        'whitespace-nowrap select-none border border-transparent',
        'transition-[background,border-color,box-shadow,transform] duration-(--dur-fast) ease-(--ease-out)',
        'active:translate-y-px active:scale-[0.99]',
        'disabled:opacity-45 disabled:cursor-not-allowed',
        full ? 'w-full' : 'w-auto',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {loading && <Spinner />}
      {!loading && iconLeft}
      {children && <span>{children}</span>}
      {!loading && iconRight}
    </button>
  );
}

function Spinner() {
  return (
    <span
      aria-hidden
      className="pl-spin inline-block h-3.5 w-3.5 rounded-full border-2 border-current"
      style={{ borderTopColor: 'transparent' }}
    />
  );
}
