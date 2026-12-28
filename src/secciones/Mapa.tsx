import type { CSSProperties } from 'react';
import { destinos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { ACERCAMIENTO, CARTA, FRANJAS, FRONTERAS, ISLAS, MAR, TIERRA, VECINAS, VISTA } from './carta';

/** Lo que depende de qué destino está elegido. Sale de CARTA para no repetir los seis en el CSS. */
const ELECCION = `@media (min-width: 64rem) {
${destinos
  .map(({ id }) => {
    const [x, y] = CARTA[id].mover;
    const con = `.atlas:has(#destino-${id}:checked)`;
    return `${con} .carta-zoom { transform: translate(${x}%, ${y}%) scale(${ACERCAMIENTO}); }
${con} #ficha-${id} { display: block; }
${con} #ruta-${id} { stroke-width: 6; opacity: 1; }`;
  })
  .join('\n')}
}`;

/** Dónde cae un punto de la carta, en porcentaje de la vista. */
function posicion({ x, y }: { x: number; y: number }): CSSProperties {
  return {
    left: `${((x - VISTA.x) / VISTA.ancho) * 100}%`,
    top: `${((y - VISTA.y) / VISTA.alto) * 100}%`,
  };
}

export function Mapa({ t }: { t: Textos }) {
  const variables = { '--acercar': ACERCAMIENTO } as CSSProperties;
  return (
    <div className="carta" style={variables}>
      <style>{ELECCION}</style>
      <div className="carta-zoom">
        <svg
          className="carta-mar"
          viewBox={`${VISTA.x} ${VISTA.y} ${VISTA.ancho} ${VISTA.alto}`}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <g id="costa">
              <path d={TIERRA} />
              {VECINAS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <g id="islas">
              {ISLAS.map((isla) => (
                <circle key={isla.x} cx={isla.x} cy={isla.y} r={isla.r} />
              ))}
            </g>
          </defs>
          {/* Más grande que la vista: al acercarse no enseña su orilla. */}
          <rect x="-500" y="-400" width="2000" height="1500" fill={MAR} />
          {FRANJAS.map(({ ancho, color }) => (
            <g key={ancho}>
              <use href="#costa" className="isobata" strokeWidth={ancho + 3} />
              <use href="#costa" className="franja" stroke={color} strokeWidth={ancho} />
            </g>
          ))}
          {/* Las islas, solo con su bajo: con todas las franjas se amontonan. */}
          <use href="#islas" className="franja" stroke={FRANJAS.at(-1)!.color} strokeWidth="18" />
          <use href="#costa" className="orilla" />
          {VECINAS.map((d) => (
            <path key={d} className="vecina" d={d} />
          ))}
          <path className="tierra" d={TIERRA} />
          {FRONTERAS.map((d) => (
            <path key={d} className="frontera" d={d} />
          ))}
          <use href="#islas" className="islas" />
          {destinos.map(({ id, estado }) => {
            const { ruta } = CARTA[id];
            const firme = estado === 'confirmado';
            return (
              ruta && (
                <path
                  key={id}
                  id={`ruta-${id}`}
                  className={`ruta ${firme ? 'ruta-firme' : 'ruta-punteada'}`}
                  d={ruta}
                  // Con la longitud normalizada se dibuja sin medirla. Las punteadas conservan la suya.
                  pathLength={firme ? 1 : undefined}
                />
              )
            );
          })}
        </svg>
        {/* En celular la carta es ilustración: solo los nombres confirmados, sin controles. */}
        {destinos
          .filter((d) => d.estado === 'confirmado')
          .map(({ id }) => (
            <div key={id} className="marca" style={posicion(CARTA[id])} aria-hidden="true">
              <span className={`rotulo nombre lado-${CARTA[id].lado}`}>
                <span className="punto" />
                <span>{t.destinos.lista[id].nombre}</span>
              </span>
            </div>
          ))}
        <fieldset className="marcas">
          <legend className="sr-only">{t.destinos.leyenda}</legend>
          {destinos.map(({ id, estado }) => (
            <div key={id} className="marca" style={posicion(CARTA[id])}>
              <input
                type="radio"
                name="destino"
                id={`destino-${id}`}
                className="sr-only"
                defaultChecked={id === 'zihuatanejo'}
                aria-describedby={`ficha-${id}`}
              />
              <label
                htmlFor={`destino-${id}`}
                className={`nombre lado-${CARTA[id].lado}${estado === 'confirmado' ? '' : ' sin-confirmar'}`}
              >
                <span className="punto" />
                <span>{t.destinos.lista[id].nombre}</span>
              </label>
            </div>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
