import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

type Curso = {
  id: keyof Textos['cursos']['lista'];
  metros: number;
  edad: number;
  precio: number;
  estado: Estado;
};

/** Profundidades y edades son las de PADI (padi.com, 2026-12-27); la lista de cursos la confirma David. */
export const cursos: Curso[] = [
  { id: 'bautizo', metros: 12, edad: 10, precio: 1900, estado: 'ejemplo' },
  { id: 'open-water', metros: 18, edad: 10, precio: 8500, estado: 'ejemplo' },
  { id: 'advanced', metros: 30, edad: 12, precio: 7500, estado: 'ejemplo' },
];
