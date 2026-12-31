import type { Textos } from '@/contenido/textos';

/** Los del reproductor y nada más: lo que recibe un componente del navegador viaja dentro de la página. */
export const textosVideo = ({ galeria: { reproducir, cargando, lento, abrir } }: Textos) => ({
  reproducir,
  cargando,
  lento,
  abrir,
});
