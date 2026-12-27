import { expect, it } from 'vitest';
import { formatearPrecio } from '@/dominio/precio';

it.each(['es', 'en'] as const)('en "%s" separa los miles, sin decimales y dice la moneda', (idioma) => {
  expect(formatearPrecio(4500, idioma)).toBe('$4,500 MXN');
  expect(formatearPrecio(950, idioma)).toBe('$950 MXN');
  expect(formatearPrecio(12500.4, idioma)).toBe('$12,500 MXN');
});
