import { describe, expect, it } from 'vitest';
import { ESTRATOS, SECCIONES } from '@/secciones/estratos';

function luminancia(hex: string) {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const canal = parseInt(hex.slice(i, i + 2), 16) / 255;
    return canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [mayor = 0, menor = 0] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (mayor + 0.05) / (menor + 0.05);
}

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

it('la página solo sube una vez: el ascenso final', () => {
  const metros: number[] = Object.values(SECCIONES);
  const fondo = metros.indexOf(Math.max(...metros));
  const descenso = metros.slice(0, fondo + 1);
  expect(descenso).toEqual(descenso.toSorted((a, b) => a - b));
  expect(metros.slice(fondo + 1)).toEqual([5]);
});
