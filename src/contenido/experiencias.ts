import type { Estado } from '@/dominio/temporadas';
import { cursos } from './cursos';
import { dato, type Dato } from './dato';
import type { fotos } from './fotos';
import type { Textos } from './textos';

type Experiencia = {
  id: keyof Textos['experiencias']['lista'];
  estado: Estado;
  /** Provisional: varias se tomaron en otra salida, y su texto lo dice. */
  foto: keyof typeof fotos;
  lugar: Dato<keyof Textos['experiencias']['lugares']>;
  /** En pesos. Los cursos no llevan: cada uno tiene el suyo en su sección. */
  precio?: Dato<number>;
};

/** La misma inmersión abre la lista de cursos: su precio se escribe una sola vez. */
const bautizo = cursos.find((c) => c.id === 'bautizo')!;

/** Las que ofrece David, en su orden de importancia (2026-12-30). Falta que diga dónde da la apnea. */
export const experiencias: Experiencia[] = [
  {
    id: 'sin-certificacion',
    estado: 'confirmado',
    foto: 'buceo',
    lugar: dato('zihuatanejo', 'confirmado'),
    precio: dato(bautizo.precio, bautizo.estado),
  },
  { id: 'cursos', estado: 'confirmado', foto: 'nocturno', lugar: dato('zihuatanejo', 'confirmado') },
  {
    id: 'ballenas',
    estado: 'confirmado',
    foto: 'portada',
    lugar: dato('zihuatanejo', 'confirmado'),
    precio: dato(1500, 'ejemplo'),
  },
  {
    id: 'safari',
    estado: 'confirmado',
    foto: 'safari',
    lugar: dato('bahia-magdalena', 'confirmado'),
    precio: dato(4500, 'ejemplo'),
  },
  {
    id: 'apnea',
    estado: 'confirmado',
    foto: 'apnea',
    lugar: dato('bahia-magdalena', 'pendiente'),
    precio: dato(1200, 'ejemplo'),
  },
];
