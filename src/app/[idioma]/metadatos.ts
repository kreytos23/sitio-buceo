import type { Metadata } from 'next';
import { marca } from '@/contenido';
import { textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { alternativas } from '@/dominio/sitio';

const REGION: Record<Idioma, string> = { es: 'es_MX', en: 'en_US' };

/**
 * Lo que cada página dice a buscadores y redes. Va entero en cada una: Next no mezcla `alternates` ni
 * `openGraph` con los de arriba, los reemplaza.
 */
export function metadatos(idioma: Idioma, ruta: string, titulo: string, descripcion: string): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: alternativas(idioma, ruta),
    openGraph: {
      type: 'website',
      siteName: marca.persona,
      locale: REGION[idioma],
      url: `/${idioma}${ruta}`,
      title: titulo,
      description: descripcion,
      // El recorte de `fotos/portada.jpg`, hecho una vez con sharp.
      images: [{ url: '/og.jpg', width: 1200, height: 630, alt: textos[idioma].fotos.portada }],
    },
  };
}
