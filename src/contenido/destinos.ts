import type { Estado } from '@/dominio/temporadas';

/** `pendiente`: David ha estado ahí, pero falta confirmar que hoy lo ofrece. */
export const destinos: { id: string; estado: Estado }[] = [
  { id: 'zihuatanejo', estado: 'confirmado' },
  { id: 'cabo-pulmo', estado: 'confirmado' },
  { id: 'bahia-magdalena', estado: 'confirmado' },
  { id: 'revillagigedo', estado: 'pendiente' },
  { id: 'michoacan', estado: 'pendiente' },
  { id: 'caribe', estado: 'pendiente' },
];
