import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { alternativas, urlBase } from '@/dominio/sitio';

afterEach(() => vi.unstubAllEnvs());

describe('dirección pública', () => {
  it('es la de producción de Vercel', () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'ejemplo.vercel.app');
    expect(urlBase()).toBe('https://ejemplo.vercel.app');
  });

  it.each([
    ['3200', 'http://localhost:3200'],
    [undefined, 'http://localhost:3000'],
  ])('en local, con PORT=%s, es %s', (puerto, esperada) => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', undefined);
    vi.stubEnv('PORT', puerto);
    expect(urlBase()).toBe(esperada);
  });
});

it('cada página apunta a sí misma y a sus dos idiomas, con el español por omisión', () => {
  expect(alternativas('es').canonical).toBe('/es');
  expect(alternativas('en', '/privacidad')).toEqual({
    canonical: '/en/privacidad',
    languages: { es: '/es/privacidad', en: '/en/privacidad', 'x-default': '/es/privacidad' },
  });
});

it('sin publicar no se anuncia el mapa del sitio ni se enumera nada', () => {
  vi.stubEnv('SITIO_PUBLICO', undefined);
  // Se deja rastrear: si no, nadie leería el `noindex`.
  expect(robots()).toEqual({ rules: { userAgent: '*', allow: '/' } });
  expect(sitemap()).toEqual([]);
});

it('publicado, se anuncia y enumera la portada, el aviso y cada actividad en los dos idiomas', () => {
  vi.stubEnv('SITIO_PUBLICO', 'si');
  vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'ejemplo.vercel.app');
  expect(robots()).toEqual({
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://ejemplo.vercel.app/sitemap.xml',
  });
  expect(sitemap().map((p) => p.url)).toEqual(
    [
      '',
      '/privacidad',
      '/noticias',
      '/actividades/sin-certificacion',
      '/actividades/cursos',
      '/actividades/ballenas',
      '/actividades/safari',
      '/actividades/apnea',
      '/expediciones/ballenas-baja',
      '/expediciones/sardine-run',
    ].flatMap((ruta) => [`https://ejemplo.vercel.app/es${ruta}`, `https://ejemplo.vercel.app/en${ruta}`]),
  );
  expect(sitemap()[3]!.alternates).toEqual({
    languages: {
      es: 'https://ejemplo.vercel.app/es/privacidad',
      en: 'https://ejemplo.vercel.app/en/privacidad',
    },
  });
});
