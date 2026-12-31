import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as contenido from '@/contenido';
import { textos } from '@/contenido/textos';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';
import { config } from '@/proxy';

const { club, david, destacado, videos } = contenido;
const ids = (lista: readonly { id: string }[]) => lista.map((x) => x.id);

describe.each(['es', 'en'] as const)('textos de "%s"', (idioma) => {
  it('cubren cada dato y cada etapa de David, y cada punto del club, en su orden', () => {
    const t = textos[idioma];
    expect(Object.keys(t.david.credenciales)).toEqual(ids(david.credenciales));
    expect(Object.keys(t.david.historia)).toEqual(ids(david.historia));
    expect(Object.keys(t.club.puntos)).toEqual([...club.puntos]);
  });
});

it('el candado no deja publicar con texto de relleno, sin el logo de PADI ni sin el video principal', () => {
  const errores = erroresDeLanzamiento(contenido, {});
  // Cuando David mande cada cosa, su línea se quita de aquí.
  for (const falta of [
    'david.biografia (ejemplo)',
    'david.padi (pendiente)',
    'club (pendiente)',
    'destacado (pendiente)',
  ])
    expect(errores).toContain(falta);
});

it('la foto de David existe', () => {
  expect(existsSync(`public${david.foto.src}`)).toBe(true);
});

it('cada video propio existe en public/videos', () => {
  const propios = [...videos, ...(destacado.valor ? [destacado.valor] : [])].flatMap((v) =>
    'archivo' in v ? [v.archivo] : [],
  );
  for (const archivo of propios) {
    expect(archivo).toMatch(/^\/videos\/[\w-]+\.mp4$/);
    expect(existsSync(`public${archivo}`)).toBe(true);
  }
});

it('un video propio no pasa por la redirección de idioma', () => {
  const [patron] = config.matcher;
  expect(new RegExp(`^${patron}$`).test('/videos/ballena.mp4')).toBe(false);
  expect(new RegExp(`^${patron}$`).test('/algo')).toBe(true);
});
