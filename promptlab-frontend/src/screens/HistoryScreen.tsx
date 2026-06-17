import { Button, Card, Icon, Tabs } from '../components/ui';
import { HISTORY, TONE_COLOR, type HistoryItem } from '../data/sampleData';

export interface HistoryScreenProps {
  onReuse?: (item: HistoryItem) => void;
}

export function HistoryScreen({ onReuse }: HistoryScreenProps) {
  return (
    <div className="mx-auto max-w-[860px] p-8">
      <p className="pl-eyebrow mb-1.5">▸ Tu historial</p>
      <h1 className="mb-[22px] font-sans text-[34px] font-bold tracking-[-0.025em] text-(--text-strong)">
        Generaciones recientes
      </h1>

      <div className="mb-[22px]">
        <Tabs
          defaultValue="todas"
          items={[
            { value: 'todas', label: 'Todas', count: HISTORY.length },
            { value: 'guardadas', label: 'Guardadas', count: 1 },
          ]}
        />
      </div>

      <div className="flex flex-col gap-3">
        {HISTORY.map((h) => (
          <Card key={h.id} interactive className="flex items-center gap-4 p-[18px]">
            <div className="w-1 flex-none self-stretch rounded" style={{ background: TONE_COLOR[h.tone] }} />
            <div className="min-w-0 flex-1">
              <h3 className="mb-1.5 font-sans text-base font-semibold text-(--text-strong)">{h.title}</h3>
              <p className="mb-1.5 truncate font-sans text-[13.5px] text-(--text-muted)">{h.preview}</p>
              <div className="flex items-center gap-3 font-mono text-[11.5px] text-(--text-faint)">
                <span className="flex items-center gap-1.5">
                  <Icon name="wand" size={12} /> {h.tool}
                </span>
                <span>·</span>
                <span>{h.when}</span>
              </div>
            </div>
            <div className="flex flex-none gap-1.5">
              <Button variant="ghost" size="sm" iconLeft={<Icon name="copy" size={15} />}>
                Copiar
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onReuse?.(h)}>
                Reusar
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
