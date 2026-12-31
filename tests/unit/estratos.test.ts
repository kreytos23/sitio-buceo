import { describe, expect, it } from 'vitest';
import { ESTRATOS, SECCIONES } from '@/secciones/estratos';
import { contraste, luminancia } from './contraste';

it('el cálculo de contraste es el de WCAG', () => {
  expect(contraste('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
});

it('cuanto más hondo, menos luz', () => {
  const luces = Object.values(ESTRATOS).flatMap((e) => [luminancia(e.inicio), luminancia(e.fin)]);
  expect(luces).toEqual(luces.toSorted((a, b) => b - a));
});

describe.each(Object.entries(ESTRATOS))('a %s m', (_, e) => {
  it.each([e.inicio, e.fin])('texto y acción contrastan sobre %s', (fondo) => {
    expect(contraste(e.texto, fondo)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(e.accion, fondo)).toBeGreaterThanOrEqual(3);
  });

  it('a media transición del degradado el texto sigue contrastando', () => {
    // Como mezcla CSS: canal por canal en sRGB.
    const mezcla = (p: number) =>
      `#${[1, 3, 5]
        .map((i) => {
          const de = parseInt(e.inicio.slice(i, i + 2), 16);
          const a = parseInt(e.fin.slice(i, i + 2), 16);
          return Math.round(de + (a - de) * p)
            .toString(16)
            .padStart(2, '0');
        })
        .join('')}`;
    for (let paso = 0; paso <= 20; paso++)
      expect(contraste(e.texto, mezcla(paso / 20))).toBeGreaterThanOrEqual(4.5);
  });

  it('el texto del botón contrasta', () => {
    expect(contraste(e.accionTexto, e.accion)).toBeGreaterThanOrEqual(4.5);
  });
});

it('la página solo sube al final: noticias a 12 m, preguntas a 5 m y contacto en la superficie', () => {
  const metros: number[] = Object.values(SECCIONES);
  const fondo = metros.indexOf(Math.max(...metros));
  const descenso = metros.slice(0, fondo + 1);
  expect(descenso).toEqual(descenso.toSorted((a, b) => a - b));
  expect(metros.slice(fondo + 1)).toEqual([12, 5, 0]);
});
