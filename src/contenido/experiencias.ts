import type { Estado } from '@/dominio/temporadas';

/** El `id` coincide con el de su foto en `fotos.ts`. */
export const experiencias: { id: string; estado: Estado }[] = [
  { id: 'safari', estado: 'confirmado' },
  { id: 'buceo', estado: 'confirmado' },
  { id: 'apnea', estado: 'confirmado' },
  { id: 'nocturno', estado: 'confirmado' },
];
