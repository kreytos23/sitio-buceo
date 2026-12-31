import { IconMovie } from '@tabler/icons-react';
import Image from 'next/image';
import { destacado } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Reproductor } from './Reproductor';
import { textosVideo } from './textosVideo';

/** El video principal. Mientras no llega, se ve el sitio que va a ocupar. */
export function Destacado({ t }: { t: Textos }) {
  const g = t.galeria;
  const video = destacado.valor;
  if (!video)
    return (
      <div className="destacado por-llegar">
        <div className="rayos" aria-hidden="true" />
        <IconMovie aria-hidden="true" stroke={1.25} />
        <p>{g.destacado.pendiente}</p>
      </div>
    );
  return (
    <div className="destacado">
      <Reproductor fuente={video} pie={g.destacado.pie} textos={textosVideo(t)}>
        <Image
          src={video.portada.src}
          width={video.portada.ancho}
          height={video.portada.alto}
          alt={g.destacado.pie}
          sizes="(min-width: 98rem) 90rem, 92vw"
        />
      </Reproductor>
    </div>
  );
}
