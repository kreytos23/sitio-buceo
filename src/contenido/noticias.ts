import type { Experiencia } from './experiencias';
import { fotos } from './fotos';
import type { Textos } from './textos';

type Noticia = {
  id: keyof Textos['noticias']['lista'];
  /** AAAA-MM-DD. */
  fecha: string;
  foto?: keyof typeof fotos;
  /** De dónde sale lo que dice. Las notas se escriben aquí: no se copian textos ni fotos ajenos. */
  fuente: string;
  /** La actividad con la que tiene que ver. */
  actividad: Experiencia['id'];
};

/** De la más reciente a la más antigua (hay prueba). La portada enseña las tres primeras. */
export const noticias: Noticia[] = [
  {
    id: 'temporada-ballenas',
    fecha: '2026-12-15',
    foto: 'portada',
    fuente: 'https://sidof.segob.gob.mx/notas/5802601',
    actividad: 'ballenas',
  },
  {
    id: 'delfines-sardina',
    fecha: '2026-12-07',
    foto: 'safari',
    fuente: fotos.safari.origen,
    actividad: 'safari',
  },
  {
    id: 'primeras-jorobadas',
    fecha: '2026-12-01',
    fuente:
      'https://periodicocorreo.com.mx/nacional/2026/dec/01/video-llegan-las-primeras-ballenas-jorobadas-a-zihuatanejo-172880.html',
    actividad: 'ballenas',
  },
];

export const RUTA_NOTICIAS = '/noticias';
