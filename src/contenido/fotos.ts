import type { Estado } from '@/dominio/temporadas';

export type Foto = {
  src: string;
  ancho: number;
  alto: number;
  autor: string;
  origen: string;
  /** `ejemplo`: imagen provisional de redes; se confirma al recibir el original. */
  estado: Estado;
};

const deReel = (archivo: string, reel: string): Foto => ({
  src: `/fotos/${archivo}.jpg`,
  ancho: 1080,
  alto: 1920,
  autor: 'David Hernández',
  origen: `https://www.instagram.com/reel/${reel}/`,
  estado: 'ejemplo',
});

/** Lo que dicen los textos de cada foto sale de la publicación de David: lugar, animal y qué hacía. */
export const fotos = {
  portada: deReel('portada', 'DgbQlJiuDwB'),
  safari: deReel('safari', 'DgqrDIWBz9i'),
  buceo: deReel('buceo', 'Dhbj0Tyx7Oc'),
  apnea: deReel('apnea', 'DgwbfnLxrR9'),
  // El video original trae marco negro: el cuadro se recortó.
  nocturno: { ...deReel('nocturno', 'Dfd1NxlOQXD'), ancho: 1008, alto: 1796 },
};
