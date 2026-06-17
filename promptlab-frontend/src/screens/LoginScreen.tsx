import logoMark from '../assets/logo-mark.svg';
import { Button, Icon, Input } from '../components/ui';

export interface LoginScreenProps {
  onLogin: () => void;
}

const STATS: [string, string][] = [
  ['+100', 'prompts curados'],
  ['+5', 'nuevos cada semana'],
  ['LATAM', 'español natural'],
];

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="flex h-full bg-(--surface-page)">
      {/* Brand panel */}
      <div
        className="pl-grain relative flex flex-1 basis-[46%] flex-col justify-between overflow-hidden border-r border-(--border-subtle) p-14"
        style={{ background: 'radial-gradient(120% 100% at 15% 0%, rgba(191,248,71,.12), transparent 55%), var(--surface-app)' }}
      >
        <div className="flex items-center gap-3">
          <img src={logoMark} width={34} height={34} alt="" />
          <span className="font-sans text-[22px] font-bold tracking-[-0.02em] text-(--text-strong)">
            Prompt<span className="text-(--accent)">Lab</span>
          </span>
        </div>

        <div>
          <p className="pl-eyebrow mb-4">▸ Prompts en español</p>
          <h1 className="mb-5 max-w-[460px] font-sans text-[46px] font-bold leading-[1.04] tracking-[-0.03em] text-(--text-strong)">
            Crea contenido que <span className="pl-accent-text">realmente conecta</span>
          </h1>
          <p className="max-w-[420px] font-sans text-[17px] leading-relaxed text-(--text-muted)">
            La mejor biblioteca de prompts en español + un generador custom que te ahorra horas.
          </p>
        </div>

        <div className="flex gap-7">
          {STATS.map(([n, l]) => (
            <div key={l}>
              <div className="font-sans text-2xl font-bold text-(--accent)">{n}</div>
              <div className="font-mono text-[11.5px] text-(--text-faint)">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 basis-[54%] items-center justify-center p-10">
        <div className="flex w-full max-w-[380px] flex-col gap-[22px]">
          <div>
            <h2 className="mb-2 font-sans text-[28px] font-bold tracking-[-0.02em] text-(--text-strong)">
              Bienvenido de vuelta
            </h2>
            <p className="font-sans text-[15px] text-(--text-muted)">Entra para seguir creando.</p>
          </div>

          <Button variant="secondary" size="lg" full iconLeft={<GoogleIcon />}>
            Continuar con Google
          </Button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-(--border-subtle)" />
            <span className="font-mono text-[11px] text-(--text-faint)">O CON EMAIL</span>
            <div className="h-px flex-1 bg-(--border-subtle)" />
          </div>

          <Input label="Email" type="email" placeholder="tu@correo.com" iconLeft={<Icon name="mail" size={18} />} defaultValue="ana@correo.com" />
          <Input label="Contraseña" type="password" placeholder="••••••••" iconLeft={<Icon name="lock" size={18} />} defaultValue="123456" />

          <Button variant="primary" size="lg" full iconRight={<Icon name="arrowRight" size={18} />} onClick={onLogin}>
            Entrar
          </Button>

          <p className="text-center font-sans text-sm text-(--text-muted)">
            ¿Nuevo aquí?{' '}
            <span className="cursor-pointer font-semibold text-(--accent)" onClick={onLogin}>
              Crea tu cuenta gratis
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M21.6 12.23c0-.68-.06-1.34-.17-1.97H12v3.73h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.29z" />
      <path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.43l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A9.99 9.99 0 0 0 12 22z" />
      <path fill="#FBBC05" d="M6.41 13.9a5.99 5.99 0 0 1 0-3.8V7.51H3.07a9.99 9.99 0 0 0 0 8.98z" />
      <path fill="#EA4335" d="M12 6.58c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.49 9.49 0 0 0 12 2.5a9.99 9.99 0 0 0-8.93 5.01l3.34 2.59C7.2 8.34 9.4 6.58 12 6.58z" />
    </svg>
  );
}
