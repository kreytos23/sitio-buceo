import type { Estado } from '@/dominio/temporadas';

type Dato<T> = { valor: T; estado: Estado };
const dato = <T>(valor: T, estado: Estado): Dato<T> => ({ valor, estado });

/** Único lugar con nombre, teléfono y redes: el nombre del negocio puede cambiar. */
export const marca = {
  persona: 'David Hernández',
  negocio: dato('Pacific Dive Trips', 'pendiente'),
  telefono: dato('+526241194020', 'confirmado'),
  google: {
    url: 'https://maps.app.goo.gl/4kTtViFAXHiBMf2d8',
    calificacion: '5.0',
    opiniones: 71,
    consultado: '2026-12-27',
    estado: 'confirmado' as Estado,
  },
  tiktok: {
    url: 'https://www.tiktok.com/@pacificdivetrips.com',
    miles: 63,
    consultado: '2026-12-27',
    estado: 'confirmado' as Estado,
  },
  instagram: 'https://www.instagram.com/pacificdivetrips/',
};
