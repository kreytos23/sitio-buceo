import { dato } from './dato';
import { fotos, type Foto } from './fotos';

type Id = keyof typeof fotos;
export type Lugar = 'baja' | 'zihuatanejo';

/** De dónde sale el video: un archivo propio en `public/videos/` o un reel de Instagram. */
export type Fuente = { archivo: `/videos/${string}.mp4` } | { reel: string };
type Video = { id: Id; lugar: Lugar } & Fuente;

const deInstagram = (lugar: Lugar, id: Id): Video => ({
  id,
  lugar,
  // La dirección ya está en el origen de la foto: así no se desparejan.
  reel: new URL(fotos[id].origen).pathname.split('/')[2]!,
});

/**
 * La galería, en este orden. El lugar sale de la publicación de David.
 *
 * Para poner un video propio: se guarda en `public/videos/` (MP4, vertical, unos 10 MB como mucho) y su línea
 * cambia por `{ id: 'safari', lugar: 'baja', archivo: '/videos/safari.mp4' }`. Uno que no esté en la lista
 * necesita además su portada en `fotos.ts` y sus textos en `fotos` y `galeria.pies`.
 */
export const videos: Video[] = [
  deInstagram('baja', 'portada'),
  deInstagram('baja', 'safari'),
  deInstagram('zihuatanejo', 'buceo'),
  deInstagram('baja', 'apnea'),
  deInstagram('zihuatanejo', 'nocturno'),
];

type Destacado = Extract<Fuente, { archivo: string }> & { portada: Pick<Foto, 'src' | 'ancho' | 'alto'> };

/**
 * El video principal, horizontal y arriba de la galería. Al llegar:
 * `dato({ archivo: '/videos/david.mp4', portada: { src: '/fotos/video-david.jpg', ancho: 1920, alto: 1080 } }, 'confirmado')`.
 */
export const destacado = dato<Destacado | null>(null, 'pendiente');
