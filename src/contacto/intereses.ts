import { experiencias } from '@/contenido';

/** Lista cerrada de «¿Qué te interesa?»: lo que se elija acaba en el asunto del correo. */
export const INTERESES = [...experiencias.map((e) => e.id), 'nose'] as const;

export type Interes = (typeof INTERESES)[number];
