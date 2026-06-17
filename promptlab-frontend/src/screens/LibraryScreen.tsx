import { useState } from 'react';
import { Badge, Card, Icon, Tag } from '../components/ui';
import { CATEGORIES, PROMPTS, TONE_COLOR, type PromptItem } from '../data/sampleData';

export interface LibraryScreenProps {
  search: string;
  onOpen?: (prompt: PromptItem) => void;
}

export function LibraryScreen({ search, onOpen }: LibraryScreenProps) {
  const [cat, setCat] = useState('all');

  let list = PROMPTS;
  if (cat !== 'all') list = list.filter((p) => p.catId === cat);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q),
    );
  }

  return (
    <div className="mx-auto max-w-[1100px] p-8">
      <p className="pl-eyebrow mb-1.5">▸ Biblioteca curada</p>
      <div className="mb-[22px] flex items-end justify-between gap-4">
        <h1 className="font-sans text-[34px] font-bold tracking-[-0.025em] text-(--text-strong)">
          Prompts en español
        </h1>
        <span className="font-mono text-[13px] text-(--text-faint)">{list.length} prompts · +5 cada semana</span>
      </div>

      <div className="mb-[26px] flex flex-wrap gap-2.5">
        {CATEGORIES.map((c) => (
          <Tag key={c.id} icon={c.emoji} selected={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
          </Tag>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[18px]">
        {list.map((p) => (
          <Card key={p.id} interactive onClick={() => onOpen?.(p)} className="flex flex-col gap-3.5">
            <div className="flex items-start justify-between">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-md border bg-(--surface-inset) text-[22px]"
                style={{ borderColor: `${TONE_COLOR[p.tone]}40` }}
              >
                {p.emoji}
              </div>
              <div className="flex items-center gap-1.5">
                {p.pro && <Badge tone="lime" solid>PRO</Badge>}
                <Icon
                  name="star"
                  size={18}
                  fill={p.fav ? 'var(--lime-500)' : 'none'}
                  className={p.fav ? 'text-(--lime-500)' : 'text-(--text-faint)'}
                />
              </div>
            </div>
            <div>
              <div className="mb-1.5 font-mono text-[11px] tracking-[.08em] text-(--text-faint) uppercase">{p.cat}</div>
              <h3 className="mb-2 font-sans text-lg font-semibold tracking-[-0.01em] leading-tight text-(--text-strong)">
                {p.title}
              </h3>
              <p className="font-sans text-sm leading-snug text-(--text-muted)">{p.desc}</p>
            </div>
            <div className="mt-auto flex items-center justify-between pt-1">
              <span className="flex items-center gap-1.5 font-mono text-xs text-(--text-faint)">
                <Icon name="zap" size={13} /> {p.uses} usos
              </span>
              <span className="flex items-center gap-1.5 font-sans text-[13px] font-semibold text-(--accent)">
                Usar <Icon name="arrowRight" size={15} />
              </span>
            </div>
          </Card>
        ))}
      </div>

      {list.length === 0 && (
        <div className="py-16 text-center font-sans text-(--text-faint)">
          Sin resultados para "{search}". Prueba otra búsqueda.
        </div>
      )}
    </div>
  );
}
