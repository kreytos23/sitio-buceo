import type { Idioma } from '@/dominio/idioma';

// <a> normal: cambiar de idioma cambia <html lang>, así que conviene cargar el documento completo.
export function SelectorIdioma({ idioma, etiqueta }: { idioma: Idioma; etiqueta: string }) {
  const otro: Idioma = idioma === 'es' ? 'en' : 'es';
  return (
    <a href={`/${otro}`} hrefLang={otro} lang={otro} data-selector-idioma className="enlace">
      {etiqueta}
    </a>
  );
}
