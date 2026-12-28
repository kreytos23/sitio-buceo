import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

/**
 * `confirmado`: lo dice el encargo del proyecto (Cabo Pulmo y cursos en Zihuatanejo) o el propio
 * David (Bahía Magdalena, reel DgqrDIWBz9i del 7 de diciembre de 2026).
 * `pendiente`: David ha estado ahí, pero falta confirmar que hoy lo ofrece.
 */
export const destinos: { id: keyof Textos['destinos']['lista']; estado: Estado }[] = [
  { id: 'zihuatanejo', estado: 'confirmado' },
  { id: 'cabo-pulmo', estado: 'confirmado' },
  { id: 'bahia-magdalena', estado: 'confirmado' },
  { id: 'revillagigedo', estado: 'pendiente' },
  { id: 'michoacan', estado: 'pendiente' },
  { id: 'caribe', estado: 'pendiente' },
];
