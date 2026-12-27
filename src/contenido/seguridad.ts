import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

/** Lo que alguien querría saber antes de bajar y David todavía no ha dicho. */
export const seguridad: { id: keyof Textos['seguridad']['pendientes']; estado: Estado }[] = [
  { id: 'instructor', estado: 'pendiente' },
  { id: 'seguro', estado: 'pendiente' },
  { id: 'auxilios', estado: 'pendiente' },
  { id: 'grupos', estado: 'pendiente' },
];
