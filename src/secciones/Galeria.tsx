import Image from 'next/image';
import { fotos, videos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

/** Igual que los anchos de `.carril > li` en globals.css. Las dos capas la comparten: una sola descarga. */
const MEDIDAS = '(min-width: 48rem) 22rem, 80vw';

const LUGARES = ['todos', 'baja', 'zihuatanejo'] as const;

export function Galeria({ t }: { t: Textos }) {
  const g = t.galeria;
  return (
    <Estrato id="galeria" className="galeria">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{g.titulo}</Titulo>
        <p className="entrada bajo-titulo">{g.texto}</p>
        {/* Sin JavaScript también filtra: lo hace el CSS con `:has()`. */}
        <fieldset className="filtro">
          <legend className="sr-only">{g.leyenda}</legend>
          {LUGARES.map((lugar) => (
            <div key={lugar}>
              <input
                type="radio"
                name="lugar"
                id={`lugar-${lugar}`}
                className="sr-only"
                defaultChecked={lugar === 'todos'}
              />
              <label htmlFor={`lugar-${lugar}`}>{g.lugares[lugar]}</label>
            </div>
          ))}
        </fieldset>
        {/* Antes del carril: se lee antes de pulsar. */}
        <p className="privacidad">{g.aviso}</p>
      </div>
      {/* Con foco propio, las flechas lo desplazan. */}
      <div className="carril" role="region" aria-label={g.carril} tabIndex={0}>
        <ul>
          {videos.map(({ id, lugar }) => {
            const foto = fotos[id];
            const pie = g.pies[id];
            return (
              <li key={id} data-lugar={lugar}>
                <div className="marco">
                  <Image
                    src={foto.src}
                    width={foto.ancho}
                    height={foto.alto}
                    alt={t.fotos[id]}
                    sizes={MEDIDAS}
                  />
                </div>
                <p className="pie">{pie}</p>
                <div className="acciones">
                  <a className="enlace" href={foto.origen} aria-label={`${g.abrir}: ${pie}`}>
                    {g.abrir}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Estrato>
  );
}
