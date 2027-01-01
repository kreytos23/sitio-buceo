import type { Estado } from '@/dominio/temporadas';
import { cursos } from './cursos';
import { dato, type Dato } from './dato';
import type { fotos } from './fotos';
import type { Pregunta } from './preguntas';
import type { Salida } from './salidas';
import type { Textos } from './textos';

export type Experiencia = {
  id: keyof Textos['experiencias']['lista'];
  estado: Estado;
  /** Provisional: varias se tomaron en otra salida, y su texto lo dice. */
  foto: keyof typeof fotos;
  lugar: Dato<keyof Textos['experiencias']['lugares']>;
  /** Dónde empieza la salida. */
  encuentro: Dato<'muelle' | null>;
  /** De qué curso toma su duración. `cursos` no lleva: cada uno tiene la suya. */
  duracion?: Dato<'bautizo' | null>;
  /** La temporada que la abre, de `temporadas`. */
  temporada?: string;
  /** Su salida con fecha, de `salidas`. */
  salida?: Salida['id'];
  /** Límites de PADI de quien baja sin certificación. */
  inmersion?: { edad: number; metros: number };
  /** Las preguntas frecuentes que le tocan, para su página. */
  preguntas: Pregunta['id'][];
};

/** Lo que va después del idioma en la dirección de su página. */
export const rutaActividad = (id: Experiencia['id']) => `/actividades/${id}`;

/** La misma inmersión abre la lista de cursos: sus límites se escriben una sola vez. */
const bautizo = cursos.find((c) => c.id === 'bautizo')!;

/** Las que ofrece David, en su orden de importancia (2026-12-30). Faltan el punto de encuentro del safari y tres duraciones. */
export const experiencias: Experiencia[] = [
  {
    id: 'sin-certificacion',
    estado: 'confirmado',
    foto: 'buceo',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    duracion: dato('bautizo', 'confirmado'),
    inmersion: { edad: bautizo.edad, metros: bautizo.metros },
    preguntas: ['empezar', 'salud', 'avion', 'incluye', 'pago'],
  },
  {
    id: 'cursos',
    estado: 'confirmado',
    foto: 'nocturno',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    preguntas: ['nadar', 'salud', 'avion', 'incluye', 'pago'],
  },
  {
    id: 'ballenas',
    estado: 'confirmado',
    foto: 'portada',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    duracion: dato(null, 'pendiente'),
    temporada: 'ballenas-zihuatanejo',
    preguntas: ['ballenas', 'incluye', 'pago'],
  },
  {
    id: 'safari',
    estado: 'confirmado',
    foto: 'safari',
    lugar: dato('bahia-magdalena', 'confirmado'),
    encuentro: dato(null, 'pendiente'),
    duracion: dato(null, 'pendiente'),
    salida: 'sardine-run',
    preguntas: ['ballenas', 'incluye', 'pago', 'seguro'],
  },
  {
    id: 'apnea',
    estado: 'confirmado',
    foto: 'apnea',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    duracion: dato(null, 'pendiente'),
    preguntas: ['incluye', 'pago'],
  },
];
