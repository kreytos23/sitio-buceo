import { describe, expect, it } from 'vitest';
import { elegirIdioma, esIdioma } from '@/dominio/idioma';

describe('elegirIdioma', () => {
  it.each([
    [null, 'es'],
    ['', 'es'],
    ['en-US,en;q=0.9', 'en'],
    ['es-MX,es;q=0.9,en;q=0.8', 'es'],
    ['en;q=0.4,es;q=0.7', 'es'],
    ['fr-FR,en;q=0.6', 'en'],
    ['fr-FR, en; q=0.6', 'en'],
    ['en;level=1', 'en'],
    ['fr-FR,de;q=0.8', 'es'],
    ['en;q=0', 'es'],
    ['en;q=basura', 'es'],
    ['EN-GB', 'en'],
  ])('%s da %s', (cabecera, esperado) => {
    expect(elegirIdioma(cabecera)).toBe(esperado);
  });
});

it('esIdioma solo acepta los publicados', () => {
  expect([esIdioma('es'), esIdioma('en'), esIdioma('fr'), esIdioma('ES')]).toEqual([
    true,
    true,
    false,
    false,
  ]);
});
