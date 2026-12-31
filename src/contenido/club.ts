import type { Estado } from '@/dominio/temporadas';
import type { Textos } from './textos';

/** La comunidad de quienes se certificaron con David. Faltan su nombre, cómo entrar y el calendario. */
export const club = {
  estado: 'pendiente' as Estado,
  puntos: ['expediciones', 'cursos', 'convivencia'] as (keyof Textos['club']['puntos'])[],
};
