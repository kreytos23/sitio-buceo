import type { Idioma } from '@/dominio/idioma';

// <a> normal: cambiar de idioma cambia <html lang>, así que conviene cargar el documento completo.
type Props = { idioma: Idioma; etiqueta: string; ancla?: string };

export function SelectorIdioma({ idioma, etiqueta, ancla = '' }: Props) {
  const otro: Idioma = idioma === 'es' ? 'en' : 'es';
  return (
    <a href={`/${otro}${ancla}`} hrefLang={otro} lang={otro} className="enlace">
      {etiqueta}
    </a>
  );
}
