import type { MetadataRoute } from 'next';
import { esPublico } from '@/dominio/lanzamiento';
import { urlBase } from '@/dominio/sitio';

/** Sin publicar no se anuncia el mapa, pero se deja rastrear: si no, nadie leería el `noindex`. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(esPublico() && { sitemap: `${urlBase()}/sitemap.xml` }),
  };
}
