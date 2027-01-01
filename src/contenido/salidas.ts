import type { Cuando } from '@/dominio/temporadas';
import { dato, type Dato } from './dato';
import type { fotos } from './fotos';
import type { Pregunta } from './preguntas';
import type { Textos } from './textos';

export type Expedicion = {
  /** Provisional, como todas. La galería tiene su video. */
  foto: keyof typeof fotos;
  /** Pendiente mientras su página lleve texto de ejemplo: lo dirá el PDF de David. */
  itinerario: Dato<null>;
  preguntas: Pregunta['id'][];
};

export type Salida = {
  id: keyof Textos['salidas']['lista'];
  cuando: Cuando;
  destino: Dato<keyof Textos['destinos']['lista']>;
  /** Solo las que tienen página propia. */
  expedicion?: Expedicion;
};

/** Lo que va después del idioma en la dirección de su página. */
export const rutaExpedicion = (id: Salida['id']) => `/expediciones/${id}`;

/** Las fechas de 2027 que dio David (2026-12-31), en orden. Cada una deja de anunciarse sola al pasar. */
export const salidas: Salida[] = [
  {
    id: 'ballenas-baja',
    cuando: { meses: ['2027-02'] },
    destino: dato('bahia-magdalena', 'confirmado'),
    expedicion: {
      foto: 'portada',
      itinerario: dato(null, 'pendiente'),
      preguntas: ['ballenas', 'incluye', 'pago', 'seguro'],
    },
  },
  {
    id: 'dia-de-la-buza',
    cuando: { dia: '2027-07-18' },
    // David dio la fecha, no el lugar.
    destino: dato('zihuatanejo', 'pendiente'),
  },
  {
    id: 'cenotes',
    cuando: { meses: ['2027-09'] },
    destino: dato('caribe', 'confirmado'),
  },
  {
    id: 'sardine-run',
    cuando: { meses: ['2027-11', '2027-12'] },
    destino: dato('bahia-magdalena', 'confirmado'),
    expedicion: {
      foto: 'safari',
      itinerario: dato(null, 'pendiente'),
      preguntas: ['ballenas', 'incluye', 'pago', 'seguro'],
    },
  },
];
