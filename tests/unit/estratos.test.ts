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

  it('el texto del botón contrasta', () => {
    expect(contraste(e.accionTexto, e.accion)).toBeGreaterThanOrEqual(4.5);
  });
});

it('la página solo sube al final: preguntas a 5 m y contacto en la superficie', () => {
  const metros: number[] = Object.values(SECCIONES);
  const fondo = metros.indexOf(Math.max(...metros));
  const descenso = metros.slice(0, fondo + 1);
  expect(descenso).toEqual(descenso.toSorted((a, b) => a - b));
  expect(metros.slice(fondo + 1)).toEqual([5, 0]);
});
