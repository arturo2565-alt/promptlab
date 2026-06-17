import type { ReactNode } from 'react';
import { Badge, Avatar, Icon, type IconName } from '../ui';
import { Logo } from './Logo';

export type ScreenId = 'library' | 'generator' | 'history' | 'settings';

interface NavItem {
  id: ScreenId;
  icon: IconName;
  label: string;
}

const NAV: NavItem[] = [
  { id: 'library', icon: 'library', label: 'Biblioteca' },
  { id: 'generator', icon: 'wand', label: 'Generador' },
  { id: 'history', icon: 'clock', label: 'Historial' },
  { id: 'settings', icon: 'settings', label: 'Ajustes' },
];

export interface AppShellProps {
  active: ScreenId;
  onNav: (id: ScreenId) => void;
  search: string;
  onSearch: (value: string) => void;
  children: ReactNode;
}

export function AppShell({ active, onNav, search, onSearch, children }: AppShellProps) {
  return (
    <div className="flex h-full bg-(--surface-page)">
      <aside className="flex w-(--sidebar-w) flex-none flex-col border-r border-(--border-subtle) bg-(--surface-app) p-4">
        <div className="flex items-center gap-2.5 p-2 pb-[18px]">
          <Logo />
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map((n) => {
            const on = active === n.id;
            return (
              <button
                key={n.id}
                onClick={() => onNav(n.id)}
                className={[
                  'flex h-[42px] items-center gap-3 rounded-md border px-3 text-left font-sans text-sm',
                  'transition-colors duration-(--dur-fast)',
                  on
                    ? 'border-(--accent-quiet-border) bg-(--accent-quiet) font-semibold text-lime-300'
                    : 'border-transparent font-medium text-(--text-muted) hover:bg-(--surface-card) hover:text-(--text-secondary)',
                ].join(' ')}
              >
                <Icon name={n.icon} size={18} />
                {n.label}
              </button>
            );
          })}
        </nav>

        <div className="flex-1" />

        <div className="rounded-lg border border-(--accent-quiet-border) bg-(--surface-card) p-4 shadow-[var(--glow-sm)]">
          <div className="mb-2 flex items-center gap-2">
            <Icon name="zap" size={16} className="text-(--accent)" fill="var(--accent)" />
            <span className="font-mono text-[0.6875rem] font-bold tracking-[.1em] text-(--accent)">PLAN FREE</span>
          </div>
          <p className="mb-3 font-sans text-[13px] leading-snug text-(--text-muted)">
            8 de 10 generaciones usadas este mes.
          </p>
          <button
            onClick={() => onNav('generator')}
            className="h-9 w-full rounded-md border-none bg-(--accent) font-sans text-[13px] font-semibold text-(--text-on-lime) shadow-[var(--glow-sm)]"
          >
            Subir a Pro
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 flex-none items-center gap-4 border-b border-(--border-subtle) bg-(--surface-app) px-8">
          <div className="flex h-10 max-w-[440px] flex-1 items-center gap-2.5 rounded-md border border-(--border-default) bg-(--surface-inset) px-3.5">
            <Icon name="search" size={18} className="text-(--text-faint)" />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Buscar prompts, categorías…"
              className="flex-1 border-none bg-transparent font-sans text-sm text-(--text-strong) outline-none"
            />
            <kbd className="rounded border border-(--border-default) px-1.5 py-px font-mono text-[0.6875rem] text-(--text-faint)">
              ⌘K
            </kbd>
          </div>
          <div className="flex-1" />
          <Badge tone="neutral">FREE</Badge>
          <Avatar name="Ana Torres" size="sm" ring />
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
