import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Badge, Button, Icon, Select, Tag, Textarea } from '../components/ui';

type Status = 'idle' | 'loading' | 'done';

const PLATFORM_OPTIONS = [
  { value: 'tiktok', label: '🎬 TikTok' },
  { value: 'ig', label: '📸 Instagram' },
  { value: 'yt', label: '▶️ YouTube' },
  { value: 'news', label: '📰 Newsletter' },
];

const FORMAT_OPTIONS = [
  { value: 'guion', label: 'Guion de video' },
  { value: 'carrusel', label: 'Carrusel' },
  { value: 'caption', label: 'Caption' },
  { value: 'hilo', label: 'Hilo' },
];

const TONES = ['cercano', 'profesional', 'divertido', 'inspirador'] as const;

const SAMPLE_RESULT = `🎬 **GANCHO** (primeros 3s)
"El 90% de la gente comete ESTE error con su quincena 👇"

📲 **DESARROLLO**
1. Pagarte al último (no primero)
2. No tener un fondo de emergencia
3. Confundir "barato" con "ahorro"

✅ **CIERRE + CTA**
"Guarda este video y cuéntame en comentarios: ¿cuál de los 3 te pegó? 💸"

#FinanzasPersonales #DineroMX #Ahorro`;

export function GeneratorScreen() {
  const [desc, setDesc] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [tone, setTone] = useState<(typeof TONES)[number]>('cercano');

  function generate() {
    setStatus('loading');
    // TODO: replace with a real call to the NestJS /generator endpoint
    setTimeout(() => setStatus('done'), 1400);
  }

  return (
    <div className="mx-auto max-w-[1080px] p-8">
      <p className="pl-eyebrow mb-1.5">✦ Generador custom</p>
      <h1 className="mb-7 font-sans text-[34px] font-bold tracking-[-0.025em] text-(--text-strong)">
        Describe lo que necesitas
      </h1>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        {/* Config panel */}
        <div className="flex flex-col gap-[18px] rounded-xl border border-(--border-subtle) bg-(--surface-card) p-6">
          <Textarea
            label="¿Qué quieres crear?"
            rows={5}
            maxLength={500}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Ej. Un video de TikTok sobre 5 errores al ahorrar dinero, tono divertido para gente de 20-30 años…"
          />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Plataforma" options={PLATFORM_OPTIONS} />
            <Select label="Formato" options={FORMAT_OPTIONS} />
          </div>
          <div>
            <div className="mb-2.5 font-sans text-sm font-medium text-(--text-secondary)">Tono</div>
            <div className="flex flex-wrap gap-2">
              {TONES.map((t) => (
                <Tag key={t} selected={tone === t} onClick={() => setTone(t)}>
                  {t}
                </Tag>
              ))}
            </div>
          </div>
          <Button
            variant="primary"
            size="lg"
            full
            loading={status === 'loading'}
            iconLeft={status === 'loading' ? null : <Icon name="sparkles" size={18} />}
            onClick={generate}
          >
            {status === 'loading' ? 'Generando…' : 'Generar contenido'}
          </Button>
          <p className="text-center font-mono text-[11px] text-(--text-faint)">
            Te quedan 2 generaciones gratis este mes
          </p>
        </div>

        {/* Output panel */}
        <div className="flex min-h-[440px] flex-col rounded-xl border border-(--border-subtle) bg-(--surface-inset) p-6">
          {status === 'idle' && (
            <div className="m-auto max-w-[280px] text-center">
              <div className="mb-3 text-4xl">✨</div>
              <p className="font-sans text-[15px] leading-relaxed text-(--text-faint)">
                Tu contenido optimizado aparecerá aquí, listo para copiar y publicar.
              </p>
            </div>
          )}

          {status === 'loading' && (
            <div className="m-auto text-center">
              <div className="pl-pulse mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-(--accent-quiet)">
                <Icon name="wand" size={24} className="text-(--accent)" />
              </div>
              <p className="font-mono text-[13px] text-(--text-muted)">Optimizando para tu audiencia…</p>
            </div>
          )}

          {status === 'done' && (
            <>
              <div className="mb-4 flex items-center justify-between">
                <Badge tone="success" dot>
                  Listo
                </Badge>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" iconLeft={<Icon name="copy" size={15} />}>
                    Copiar
                  </Button>
                  <Button variant="secondary" size="sm" iconLeft={<Icon name="download" size={15} />}>
                    Markdown
                  </Button>
                </div>
              </div>
              <div className="prose-pl flex-1 overflow-y-auto font-sans text-sm leading-relaxed text-(--text-body)">
                <ReactMarkdown>{SAMPLE_RESULT}</ReactMarkdown>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
