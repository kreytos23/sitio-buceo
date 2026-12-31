import { experiencias, rutaActividad } from '@/contenido/experiencias';
import { RUTA_NOTICIAS } from '@/contenido/noticias';
import { rutaExpedicion, salidas } from '@/contenido/salidas';
import type { Idioma } from './idioma';

/** Las páginas que existen en cada idioma: lo que va después de él. */
export const PAGINAS: readonly string[] = [
  '',
  '/privacidad',
  RUTA_NOTICIAS,
  ...experiencias.map((e) => rutaActividad(e.id)),
  ...salidas.filter((s) => s.expedicion).map((s) => rutaExpedicion(s.id)),
];

/** La dirección pública: la de producción en Vercel o, en local, el puerto en uso. */
export const urlBase = (): string => {
  const produccion = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return produccion ? `https://${produccion}` : `http://localhost:${process.env.PORT || 3000}`;
};

/** Dirección canónica de una página y sus versiones. `ruta` es lo que va después del idioma. */
export const alternativas = (idioma: Idioma, ruta = '') => ({
  canonical: `/${idioma}${ruta}`,
  languages: { es: `/es${ruta}`, en: `/en${ruta}`, 'x-default': `/es${ruta}` },
});
