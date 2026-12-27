import { fotos } from './fotos';

type Id = keyof typeof fotos;
export type Lugar = 'baja' | 'zihuatanejo';

const en = (lugar: Lugar, id: Id) => ({
  id,
  lugar,
  // La dirección ya está en el origen de la foto: así no se desparejan.
  reel: new URL(fotos[id].origen).pathname.split('/')[2]!,
});

/** La galería, en este orden. El lugar sale de la publicación de David. */
export const videos = [
  en('baja', 'portada'),
  en('baja', 'safari'),
  en('zihuatanejo', 'buceo'),
  en('baja', 'apnea'),
  en('zihuatanejo', 'nocturno'),
];
