import type { Idioma } from '@/dominio/idioma';
import type { Estado } from '@/dominio/temporadas';

type Resena = { autor: string; texto: string; idioma: Idioma; enlace: string };

/**
 * Los textos los pegan Cesar o David desde la ficha de Google, literales. Si quien escribió una pide
 * retirarla, se borra.
 */
export const resenas: { estado: Estado; lista: Resena[] } = { estado: 'pendiente', lista: [] };
