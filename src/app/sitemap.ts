import type { MetadataRoute } from 'next';
import { IDIOMAS } from '@/dominio/idioma';
import { esPublico } from '@/dominio/lanzamiento';
import { PAGINAS, urlBase } from '@/dominio/sitio';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!esPublico()) return [];
  const base = urlBase();
  return PAGINAS.flatMap((ruta) =>
    IDIOMAS.map((idioma) => ({
      url: `${base}/${idioma}${ruta}`,
      alternates: { languages: { es: `${base}/es${ruta}`, en: `${base}/en${ruta}` } },
    })),
  );
}
