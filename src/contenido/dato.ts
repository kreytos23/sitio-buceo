import type { Estado } from '@/dominio/temporadas';

export type Dato<T> = { valor: T; estado: Estado };
export const dato = <T>(valor: T, estado: Estado): Dato<T> => ({ valor, estado });
