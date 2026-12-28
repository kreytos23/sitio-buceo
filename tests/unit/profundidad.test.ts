import { expect, it } from 'vitest';
import { metrosEn } from '@/dominio/profundidad';

const puntos = [
  { y: 0, metros: 0 },
  { y: 800, metros: 0 },
  { y: 1000, metros: 5 },
  { y: 1800, metros: 5 },
];

it.each([
  [-50, 0],
  [0, 0],
  [500, 0],
  [900, 2.5],
  [1000, 5],
  [1400, 5],
  [9999, 5],
])('en y=%s marca %s m', (y, metros) => {
  expect(metrosEn(y, puntos)).toBe(metros);
});

it('también asciende', () => {
  expect(
    metrosEn(50, [
      { y: 0, metros: 40 },
      { y: 100, metros: 0 },
    ]),
  ).toBe(20);
});

it('sin puntos marca la superficie', () => {
  expect(metrosEn(100, [])).toBe(0);
});

it('donde dos puntos comparten `y` manda el primero', () => {
  expect(
    metrosEn(100, [
      { y: 0, metros: 0 },
      { y: 100, metros: 5 },
      { y: 100, metros: 10 },
    ]),
  ).toBe(5);
});
