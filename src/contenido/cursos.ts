import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

type Curso = { id: keyof Textos['cursos']['lista']; edad: number; estado: Estado };

type Inmersion = Curso & {
  /** De las profundidades de la página: de ahí sale el color de su tarjeta. */
  metros: 12 | 18 | 30 | 40;
  /** Hasta qué edad, y a cuánto, PADI limita la profundidad de los menores. */
  menores?: { edad: number; metros: number };
};

/*
 * La lista y las duraciones son de David (2026-12-31). Profundidades, edades y requisitos, de PADI
 * (padi.com, 2026-12-31).
 */

/** Los que se dibujan en el corte del mar: cada uno baja más que el anterior. */
export const cursos: Inmersion[] = [
  { id: 'bautizo', metros: 12, edad: 10, estado: 'confirmado' },
  { id: 'open-water', metros: 18, edad: 10, menores: { edad: 11, metros: 12 }, estado: 'confirmado' },
  { id: 'advanced', metros: 30, edad: 12, menores: { edad: 14, metros: 21 }, estado: 'confirmado' },
];

/** Los que no se distinguen por su profundidad. */
export const masCursos: { id: keyof Textos['cursos']['grupos']; cursos: Curso[] }[] = [
  {
    id: 'avanzar',
    cursos: [
      { id: 'rescue', edad: 12, estado: 'confirmado' },
      { id: 'divemaster', edad: 18, estado: 'confirmado' },
    ],
  },
  {
    id: 'sin-tanque',
    cursos: [
      { id: 'skin-diver', edad: 8, estado: 'confirmado' },
      { id: 'guia-snorkel', edad: 18, estado: 'confirmado' },
    ],
  },
];
