import type { HTMLAttributes } from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  name?: string;
  size?: AvatarSize;
  ring?: boolean;
}

const DIMENSIONS: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 };

const PALETTE = [
  { bg: 'var(--lime-500)', fg: '#0A1300' },
  { bg: 'var(--cyan-500)', fg: '#04201F' },
  { bg: 'var(--magenta-500)', fg: '#2A0820' },
  { bg: 'var(--coral-500)', fg: '#2A0808' },
  { bg: 'var(--violet-400)', fg: '#160A2A' },
];

export function Avatar({ src = null, name = '', size = 'md', ring = false, className = '', style, ...rest }: AvatarProps) {
  const d = DIMENSIONS[size];
  const hash = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const swatch = PALETTE[hash % PALETTE.length];
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  return (
    <div
      className={['inline-flex flex-none items-center justify-center overflow-hidden rounded-full font-sans font-bold tracking-[-0.02em]', className].join(' ')}
      style={{
        width: d,
        height: d,
        fontSize: d * 0.4,
        background: src ? 'var(--ink-700)' : swatch.bg,
        color: swatch.fg,
        boxShadow: ring ? '0 0 0 2px var(--surface-card), 0 0 0 4px var(--accent)' : 'none',
        ...style,
      }}
      {...rest}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials || '?'}
    </div>
  );
}
