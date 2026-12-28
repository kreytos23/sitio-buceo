import type { Idioma } from '@/dominio/idioma';
import { en } from './en';
import { es, type Textos } from './es';

export type { Textos };
export const textos: Record<Idioma, Textos> = { es, en };
