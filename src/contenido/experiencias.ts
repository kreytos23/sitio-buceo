import type { Estado } from '@/dominio/temporadas';
import { cursos } from './cursos';
import { dato, type Dato } from './dato';
import type { fotos } from './fotos';
import type { Pregunta } from './preguntas';
import type { Textos } from './textos';

export type Experiencia = {
  id: keyof Textos['experiencias']['lista'];
  estado: Estado;
  /** Provisional: varias se tomaron en otra salida, y su texto lo dice. */
  foto: keyof typeof fotos;
  lugar: Dato<keyof Textos['experiencias']['lugares']>;
  /** Dónde empieza la salida. */
  encuentro: Dato<'muelle' | null>;
  /** En pesos. Los cursos no llevan: cada uno tiene el suyo en su sección. */
  precio?: Dato<number>;
  /** La temporada que la abre, de `temporadas`. */
  temporada?: string;
  /** Límites de PADI de quien baja sin certificación. */
  inmersion?: { edad: number; metros: number };
  /** Las preguntas frecuentes que le tocan, para su página. */
  preguntas: Pregunta['id'][];
};

/** Lo que va después del idioma en la dirección de su página. */
export const rutaActividad = (id: Experiencia['id']) => `/actividades/${id}`;

/** La misma inmersión abre la lista de cursos: su precio se escribe una sola vez. */
const bautizo = cursos.find((c) => c.id === 'bautizo')!;

/** Las que ofrece David, en su orden de importancia (2026-12-30). Falta el punto de encuentro del safari. */
export const experiencias: Experiencia[] = [
  {
    id: 'sin-certificacion',
    estado: 'confirmado',
    foto: 'buceo',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    precio: dato(bautizo.precio, bautizo.estado),
    inmersion: { edad: bautizo.edad, metros: bautizo.metros },
    preguntas: ['empezar', 'salud', 'avion'],
  },
  {
    id: 'cursos',
    estado: 'confirmado',
    foto: 'nocturno',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    preguntas: ['nadar', 'salud', 'avion'],
  },
  {
    id: 'ballenas',
    estado: 'confirmado',
    foto: 'portada',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    precio: dato(1500, 'ejemplo'),
    temporada: 'ballenas-zihuatanejo',
    preguntas: ['ballenas'],
  },
  {
    id: 'safari',
    estado: 'confirmado',
    foto: 'safari',
    lugar: dato('bahia-magdalena', 'confirmado'),
    encuentro: dato(null, 'pendiente'),
    precio: dato(4500, 'ejemplo'),
    preguntas: ['ballenas'],
  },
  {
    id: 'apnea',
    estado: 'confirmado',
    foto: 'apnea',
    lugar: dato('zihuatanejo', 'confirmado'),
    encuentro: dato('muelle', 'confirmado'),
    precio: dato(1200, 'ejemplo'),
    preguntas: [],
  },
];
