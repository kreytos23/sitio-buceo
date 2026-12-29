import type { CSSProperties } from 'react';
import { HOJAS_ATRAS, HOJAS_FRENTE, TRONCO } from './palma';

type Lado = 'izquierda' | 'derecha';
const LADOS: Lado[] = ['izquierda', 'derecha'];

type Palma = {
  /** Dónde pisa: a lo ancho de su orilla y, en %, a lo alto. */
  x: string;
  y: number;
  /** Alto respecto a la palmera más alta. */
  escala: number;
  /** El trazo se inclina a la derecha; al revés, a la izquierda. */
  espejo?: boolean;
  /** En qué anchos de pantalla cabe sin acercarse al texto. */
  cabe: 'angosta' | 'mediana' | 'amplia' | 'ancha';
};

const PALMAS: Record<Lado, Palma[]> = {
  izquierda: [{ x: '16%', y: 74, escala: 0.62, cabe: 'ancha' }],
  derecha: [
    // Justo a la derecha de los enlaces, que en un celular casi llegan al borde.
    { x: 'max(74%, min(96%, 21.3rem - 64cqi))', y: 64, escala: 1, cabe: 'angosta' },
    { x: '90%', y: 78, escala: 1, espejo: true, cabe: 'mediana' },
    { x: '94%', y: 82, escala: 0.72, cabe: 'amplia' },
    { x: '83%', y: 70, escala: 1, espejo: true, cabe: 'amplia' },
    { x: '54%', y: 40, escala: 0.55, espejo: true, cabe: 'ancha' },
  ],
};

const ARENA = {
  izquierda: {
    seca: 'M0 0C14 3 24 14 40 26S74 58 100 100H0Z',
    mojada: 'M0 46C20 50 34 58 52 70S84 92 100 100H0Z',
  },
  derecha: {
    seca: 'M100 0C88 2 78 12 64 24S28 60 0 100H100Z',
    mojada: 'M100 44C82 48 66 56 48 68S16 92 0 100H100Z',
  },
};

function Arena({ lado }: { lado: Lado }) {
  return (
    <svg className="arena" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d={ARENA[lado].seca} />
      <path className="mojada" d={ARENA[lado].mojada} />
    </svg>
  );
}

/** Las dos orillas y los cerros de la bahía, detrás del texto de la portada. */
export function Playa() {
  return (
    <div className="playa" aria-hidden="true">
      <svg className="silueta">
        <defs>
          <path id="hojas-atras" d={HOJAS_ATRAS} />
          <path id="tronco" d={TRONCO} />
          <path id="hojas" d={HOJAS_FRENTE} />
        </defs>
      </svg>
      <svg className="cerros" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 22C60 8 120 14 180 34S300 40 360 58 470 78 540 84 660 88 720 80 820 52 880 48 980 22 1050 14 1150 20 1200 8V100H0Z" />
        <path d="M0 52C50 40 110 52 170 66S290 74 350 84 480 94 560 95 700 95 760 90 860 76 920 66 1030 56 1090 42 1160 46 1200 36V100H0Z" />
      </svg>
      {LADOS.map((lado) => (
        <div key={lado} className={`orilla-${lado}`}>
          {PALMAS[lado].map(({ x, y, escala, espejo, cabe }) => (
            <div
              key={`${x}-${cabe}`}
              className={`palma ${cabe}`}
              style={
                {
                  '--x': x,
                  '--y': `${y}%`,
                  '--escala': escala,
                  '--lado': espejo ? -1 : 1,
                } as CSSProperties
              }
            >
              {['hojas atras', 'tronco', 'hojas'].map((parte) => (
                <svg key={parte} className={parte} viewBox="0 0 400 640">
                  <use href={`#${parte.replace(' ', '-')}`} />
                </svg>
              ))}
            </div>
          ))}
          <Arena lado={lado} />
        </div>
      ))}
    </div>
  );
}

/**
 * El aire que asoma entre las olas. Se mueve la silueta, y lo que enseña se mueve al revés: así la arena se
 * queda en su sitio y el agua pasa por encima, todo con `transform`.
 */
export function LineaDelAire() {
  return (
    <>
      <svg className="silueta" aria-hidden="true">
        <clipPath id="ola" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.000416667 0.0166667)"
            d="M0 0H2400V30C2250 52 2150 52 2000 30S1750 8 1600 30S1350 52 1200 30S950 8 800 30S550 52 400 30S150 8 0 30Z"
          />
        </clipPath>
      </svg>
      <div className="linea-agua" aria-hidden="true">
        <div className="tras-la-ola">
          {LADOS.map((lado) => (
            <div key={lado} className={`orilla-${lado}`}>
              <Arena lado={lado} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
