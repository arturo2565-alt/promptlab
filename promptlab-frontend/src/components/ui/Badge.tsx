import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeTone =
  | 'lime'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'cyan'
  | 'magenta';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: BadgeTone;
  solid?: boolean;
  dot?: boolean;
}

const TONE_CLASSES: Record<BadgeTone, { soft: string; solid: string }> = {
  lime: {
    soft: 'bg-(--accent-quiet) text-lime-400 border-(--accent-quiet-border)',
    solid: 'bg-lime-500 text-(--text-on-lime) border-transparent',
  },
  neutral: {
    soft: 'bg-ink-750 text-(--text-secondary) border-(--border-subtle)',
    solid: 'bg-ink-600 text-(--text-strong) border-transparent',
  },
  success: {
    soft: 'bg-(--success-bg) text-(--success-500) border-[rgba(91,229,132,0.28)]',
    solid: 'bg-(--success-500) text-[#06210F] border-transparent',
  },
  warning: {
    soft: 'bg-(--warning-bg) text-(--warning-500) border-[rgba(255,197,61,0.28)]',
    solid: 'bg-(--warning-500) text-[#251B00] border-transparent',
  },
  danger: {
    soft: 'bg-(--danger-bg) text-(--danger-500) border-[rgba(255,107,107,0.28)]',
    solid: 'bg-(--danger-500) text-[#2A0808] border-transparent',
  },
  info: {
    soft: 'bg-(--info-bg) text-(--info-500) border-[rgba(91,184,255,0.28)]',
    solid: 'bg-(--info-500) text-[#06182A] border-transparent',
  },
  cyan: {
    soft: 'bg-[rgba(47,212,222,0.12)] text-cyan-400 border-[rgba(47,212,222,0.28)]',
    solid: 'bg-cyan-500 text-[#04201F] border-transparent',
  },
  magenta: {
    soft: 'bg-[rgba(249,79,190,0.12)] text-magenta-400 border-[rgba(249,79,190,0.28)]',
    solid: 'bg-magenta-500 text-[#2A0820] border-transparent',
  },
};

export function Badge({ children, tone = 'lime', solid = false, dot = false, className = '', ...rest }: BadgeProps) {
  const t = TONE_CLASSES[tone] ?? TONE_CLASSES.lime;
  return (
    <span
      className={[
        'inline-flex h-[22px] items-center gap-1 whitespace-nowrap rounded-full border px-2',
        'font-mono text-[0.6875rem] font-bold tracking-wide uppercase',
        solid ? t.solid : t.soft,
        className,
      ].join(' ')}
      {...rest}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
