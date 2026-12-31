import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

/**
 * Lo dijo David (2026-12-31). `pendiente`: falta confirmar que hoy lo ofrece; van al final, porque su
 * ficha es más pequeña.
 */
export const destinos: { id: keyof Textos['destinos']['lista']; estado: Estado }[] = [
  { id: 'zihuatanejo', estado: 'confirmado' },
  { id: 'bahia-magdalena', estado: 'confirmado' },
  { id: 'michoacan', estado: 'confirmado' },
  { id: 'caribe', estado: 'confirmado' },
  { id: 'cabo-pulmo', estado: 'pendiente' },
];
