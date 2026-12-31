import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

/** Lo confirmado lo dijo David (2026-12-31); lo pendiente se nombra en `t.seguridad.pendientes`. */
type Respaldo =
  | { id: keyof Textos['seguridad']['garantias']; estado: Extract<Estado, 'confirmado'> }
  | { id: keyof Textos['seguridad']['pendientes']; estado: Extract<Estado, 'pendiente'> };

export const seguridad: Respaldo[] = [
  { id: 'seguro', estado: 'confirmado' },
  { id: 'auxilios', estado: 'confirmado' },
  { id: 'grupos', estado: 'confirmado' },
  { id: 'responsiva', estado: 'confirmado' },
  { id: 'instructor', estado: 'pendiente' },
];
