import { experiencias } from '@/contenido';
import type { Textos } from '@/contenido/textos';

/** Lista cerrada de «¿Qué te interesa?»: lo que se elija acaba en el asunto del correo. */
export const INTERESES = [...experiencias.map((e) => e.id), 'nose'] as const;

export type Interes = (typeof INTERESES)[number];

export const nombreInteres = ({ contacto, experiencias: { lista } }: Textos, id: Interes): string =>
  id === 'nose' ? contacto.nose : lista[id].nombre;
