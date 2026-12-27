import type { Estado } from '@/dominio/temporadas';
import { dato, type Dato } from './dato';
import type { fotos } from './fotos';
import type { Textos } from './textos';

/** El `id` es también el de sus textos y el de su foto: si falta uno, no compila. */
type Id = keyof Textos['experiencias']['lista'] & keyof typeof fotos;

/** `precio` en pesos. */
export const experiencias: { id: Id; estado: Estado; precio: Dato<number> }[] = [
  { id: 'safari', estado: 'confirmado', precio: dato(4500, 'ejemplo') },
  { id: 'buceo', estado: 'confirmado', precio: dato(1800, 'ejemplo') },
  { id: 'apnea', estado: 'confirmado', precio: dato(1200, 'ejemplo') },
  { id: 'nocturno', estado: 'confirmado', precio: dato(2200, 'ejemplo') },
];
