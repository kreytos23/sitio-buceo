import type { Estado } from '@/dominio/temporadas';
import type { fotos } from './fotos';
import type { Textos } from './textos';

/** El `id` es también el de sus textos y el de su foto: si falta uno, no compila. */
type Id = keyof Textos['experiencias']['lista'] & keyof typeof fotos;

export const experiencias: { id: Id; estado: Estado }[] = [
  { id: 'safari', estado: 'confirmado' },
  { id: 'buceo', estado: 'confirmado' },
  { id: 'apnea', estado: 'confirmado' },
  { id: 'nocturno', estado: 'confirmado' },
];
