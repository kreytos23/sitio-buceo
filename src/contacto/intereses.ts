import { experiencias } from '@/contenido';
import type { Textos } from '@/contenido/textos';

/** Lista cerrada de «¿Qué te interesa?»: lo que se elija acaba en el asunto del correo. */
export const INTERESES = [...experiencias.map((e) => e.id), 'cursos', 'nose'] as const;

export type Interes = (typeof INTERESES)[number];

export const nombreInteres = ({ contacto, experiencias: { lista } }: Textos, id: Interes): string =>
  id === 'cursos' || id === 'nose' ? contacto[id] : lista[id].nombre;
