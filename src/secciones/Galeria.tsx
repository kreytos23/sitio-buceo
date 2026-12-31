import { fotos, videos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Linterna } from '@/movimiento/Linterna';
import { Titulo } from '@/movimiento/Titulo';
import { Destacado } from './Destacado';
import { Estrato } from './Estrato';
import { Flechas } from './Flechas';
import { Reproductor } from './Reproductor';
import { textosVideo } from './textosVideo';

/** Igual que los anchos de `.carril > li` en globals.css. Las dos capas la comparten: una sola descarga. */
const MEDIDAS = '(min-width: 100rem) 27rem, (min-width: 48rem) 22rem, 80vw';

const LUGARES = ['todos', 'baja', 'zihuatanejo'] as const;

export function Galeria({ t }: { t: Textos }) {
  const g = t.galeria;
  return (
    <Estrato id="galeria" className="galeria">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{g.titulo}</Titulo>
        <p className="entrada bajo-titulo">{g.texto}</p>
        <Destacado t={t} />
        <div className="mandos">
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
          <Flechas carril="carril" anteriores={g.anteriores} siguientes={g.siguientes} />
        </div>
        {/* Antes del carril: se lee antes de pulsar. */}
        {videos.some((v) => 'reel' in v) && <p className="privacidad">{g.aviso}</p>}
      </div>
      {/* Con foco propio, las flechas lo desplazan. */}
      <div id="carril" className="carril" role="region" aria-label={g.carril} tabIndex={0}>
        <ul role="list">
          {videos.map((video) => {
            const { id, lugar } = video;
            const foto = fotos[id];
            const pie = g.pies[id];
            return (
              <li key={id} data-lugar={lugar}>
                <Reproductor fuente={video} pie={pie} textos={textosVideo(t)}>
                  <Linterna
                    src={foto.src}
                    ancho={foto.ancho}
                    alto={foto.alto}
                    alt={t.fotos[id]}
                    medidas={MEDIDAS}
                  />
                </Reproductor>
              </li>
            );
          })}
        </ul>
      </div>
    </Estrato>
  );
}
