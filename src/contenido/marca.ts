import type { Estado } from '@/dominio/temporadas';

type Dato<T> = { valor: T; estado: Estado };
const dato = <T>(valor: T, estado: Estado): Dato<T> => ({ valor, estado });

/** Único lugar con nombre, teléfono y redes: el nombre del negocio puede cambiar. */
export const marca = {
  persona: 'David Hernández',
  negocio: dato('Pacific Dive Trips', 'pendiente'),
  telefono: dato('+526241194020', 'confirmado'),
  /** Los textos describen su trabajo: David los lee y los aprueba antes del lanzamiento. */
  textosAprobados: { estado: 'pendiente' as Estado },
  google: dato('https://maps.app.goo.gl/4kTtViFAXHiBMf2d8', 'confirmado'),
  tiktok: dato('https://www.tiktok.com/@pacificdivetrips.com', 'confirmado'),
  instagram: dato('https://www.instagram.com/pacificdivetrips/', 'confirmado'),
};
