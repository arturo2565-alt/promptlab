export interface Category {
  id: string;
  emoji: string;
  label: string;
}

export interface PromptItem {
  id: number;
  title: string;
  cat: string;
  catId: string;
  emoji: string;
  tone: 'lime' | 'cyan' | 'magenta' | 'coral';
  desc: string;
  uses: string;
  pro: boolean;
  fav: boolean;
}

export interface HistoryItem {
  id: string;
  title: string;
  tool: string;
  when: string;
  tone: 'lime' | 'cyan' | 'magenta' | 'coral';
  preview: string;
}

export const CATEGORIES: Category[] = [
  { id: 'all', emoji: '✨', label: 'Todos' },
  { id: 'ig', emoji: '📸', label: 'Instagram' },
  { id: 'tiktok', emoji: '🎬', label: 'TikTok' },
  { id: 'yt', emoji: '▶️', label: 'YouTube' },
  { id: 'copy', emoji: '✍️', label: 'Copywriting' },
  { id: 'news', emoji: '📰', label: 'Newsletter' },
  { id: 'ads', emoji: '🎯', label: 'Ads' },
  { id: 'finanzas', emoji: '💸', label: 'Finanzas' },
];

export const PROMPTS: PromptItem[] = [
  { id: 1, title: 'Carrusel viral de 7 slides', cat: 'Instagram', catId: 'ig', emoji: '📸', tone: 'magenta', desc: 'Estructura gancho → valor → CTA para un carrusel que detiene el scroll. Optimizado para alcance orgánico.', uses: '3.2k', pro: false, fav: true },
  { id: 2, title: 'Hook de TikTok en 3 segundos', cat: 'TikTok', catId: 'tiktok', emoji: '🎬', tone: 'cyan', desc: 'Genera 10 ganchos de apertura que retienen audiencia en los primeros segundos del video.', uses: '5.8k', pro: false, fav: false },
  { id: 3, title: 'Newsletter que la gente abre', cat: 'Newsletter', catId: 'news', emoji: '📰', tone: 'coral', desc: 'Asunto + intro + cuerpo con storytelling. Tono cercano, español neutral LATAM.', uses: '1.9k', pro: true, fav: false },
  { id: 4, title: 'Guion de Reel educativo', cat: 'Instagram', catId: 'ig', emoji: '📸', tone: 'magenta', desc: 'Convierte cualquier tema en un guion de 30s con gancho, 3 puntos y cierre memorable.', uses: '4.1k', pro: false, fav: true },
  { id: 5, title: 'Copy de anuncio que convierte', cat: 'Ads', catId: 'ads', emoji: '🎯', tone: 'lime', desc: 'Framework PAS (Problema-Agitación-Solución) para Meta Ads. Incluye 3 variaciones A/B.', uses: '2.7k', pro: true, fav: false },
  { id: 6, title: 'Hilo de X / Twitter', cat: 'Copywriting', catId: 'copy', emoji: '✍️', tone: 'cyan', desc: 'Estructura de hilo viral: tweet ancla, desarrollo en bloques y cierre con CTA suave.', uses: '3.5k', pro: false, fav: false },
  { id: 7, title: 'Plan de contenido semanal', cat: 'Instagram', catId: 'ig', emoji: '📸', tone: 'magenta', desc: '7 días de ideas listas: formato, gancho y caption para cada publicación de la semana.', uses: '6.4k', pro: true, fav: true },
  { id: 8, title: 'Caption con storytelling', cat: 'Copywriting', catId: 'copy', emoji: '✍️', tone: 'lime', desc: 'Transforma un mensaje plano en una historia con emoción, tensión y un cierre que invita a comentar.', uses: '2.2k', pro: false, fav: false },
  { id: 9, title: 'Título de YouTube optimizado', cat: 'YouTube', catId: 'yt', emoji: '▶️', tone: 'coral', desc: 'Genera 8 títulos con alto CTR balanceando curiosidad, claridad y palabras clave.', uses: '1.6k', pro: false, fav: false },
];

export const HISTORY: HistoryItem[] = [
  { id: 'h1', title: 'Carrusel: 5 errores al ahorrar dinero', tool: 'Carrusel viral de 7 slides', when: 'Hace 2 horas', tone: 'magenta', preview: 'Slide 1 — "El 80% de la gente comete este error con su quincena 👀" ...' },
  { id: 'h2', title: 'Hook TikTok: rutina de productividad', tool: 'Hook de TikTok en 3 segundos', when: 'Ayer', tone: 'cyan', preview: '"Deja de planear tu día así (estás perdiendo 2 horas)" ...' },
  { id: 'h3', title: 'Newsletter: lanzamiento de curso', tool: 'Newsletter que la gente abre', when: 'Hace 3 días', tone: 'coral', preview: 'Asunto: "Abrí las puertas (y se están cerrando rápido)" ...' },
  { id: 'h4', title: 'Copy anuncio: app de finanzas', tool: 'Copy de anuncio que convierte', when: 'Hace 5 días', tone: 'lime', preview: '¿Cansado de no saber a dónde se va tu dinero? ...' },
];

export const TONE_COLOR: Record<PromptItem['tone'], string> = {
  lime: 'var(--lime-500)',
  cyan: 'var(--cyan-500)',
  magenta: 'var(--magenta-500)',
  coral: 'var(--coral-500)',
};
