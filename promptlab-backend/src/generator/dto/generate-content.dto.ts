export type GeneratorPlatform = 'tiktok' | 'ig' | 'yt' | 'news';
export type GeneratorFormat = 'guion' | 'carrusel' | 'caption' | 'hilo';
export type GeneratorTone =
  | 'cercano'
  | 'profesional'
  | 'divertido'
  | 'inspirador';

export class GenerateContentDto {
  description: string;
  platform: GeneratorPlatform;
  format: GeneratorFormat;
  tone: GeneratorTone;
}
