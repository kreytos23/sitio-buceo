import type { Idioma } from '@/dominio/idioma';

/** `ruta` es lo que va después del idioma: así se llega a la misma página en el otro. */
type Props = { idioma: Idioma; etiqueta: string; ruta?: string; ancla?: string };

// <a> normal: cambiar de idioma cambia <html lang>, así que conviene cargar el documento completo.
export function SelectorIdioma({ idioma, etiqueta, ruta = '', ancla = '' }: Props) {
  const otro: Idioma = idioma === 'es' ? 'en' : 'es';
  return (
    <a href={`/${otro}${ruta}${ancla}`} hrefLang={otro} lang={otro} className="enlace">
      {etiqueta}
    </a>
  );
}
