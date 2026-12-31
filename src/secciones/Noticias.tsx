import Image from 'next/image';
import { fotos, noticias } from '@/contenido';
import { RUTA_NOTICIAS } from '@/contenido/noticias';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearFecha } from '@/dominio/temporadas';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

/** Las tres más recientes: la primera con su foto; el texto completo y la fuente, en su página. */
export function Noticias({ t, idioma }: { t: Textos; idioma: Idioma }) {
  return (
    <Estrato id="noticias">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.noticias.titulo}</Titulo>
        <ul className="notas" role="list">
          {noticias.slice(0, 3).map(({ id, fecha, foto }, i) => {
            const { titulo, resumen } = t.noticias.lista[id];
            const imagen = i === 0 && foto ? fotos[foto] : undefined;
            return (
              <li key={id}>
                {imagen && (
                  <figure>
                    <Image
                      src={imagen.src}
                      width={imagen.ancho}
                      height={imagen.alto}
                      alt={t.fotos[foto!]}
                      sizes="(min-width: 64rem) 55vw, 92vw"
                    />
                    <figcaption>{t.galeria.pies[foto!]}</figcaption>
                  </figure>
                )}
                <div>
                  <time dateTime={fecha}>{formatearFecha(fecha, idioma)}</time>
                  <h3>
                    <a href={`/${idioma}${RUTA_NOTICIAS}#${id}`}>{titulo}</a>
                  </h3>
                  <p>{resumen}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <a className="enlace todas-las-notas" href={`/${idioma}${RUTA_NOTICIAS}`}>
          {t.noticias.todas}
        </a>
      </div>
    </Estrato>
  );
}
