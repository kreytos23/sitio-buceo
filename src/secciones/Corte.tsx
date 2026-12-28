import { IconScubaDiving, IconSpeedboat } from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { cursos } from '@/contenido';

/** Posición, tamaño y giro de cada sardina, en unidades del dibujo. */
const CARDUMEN = [
  [8, 20, 1, -4],
  [30, 11, 0.9, 2],
  [36, 28, 1.1, -2],
  [58, 18, 1, 0],
  [62, 37, 0.85, -5],
  [84, 8, 0.8, 3],
  [88, 27, 1.15, -3],
  [94, 44, 0.9, -6],
  [116, 17, 1, 2],
  [120, 36, 1, -4],
  [146, 10, 0.85, 4],
  [150, 27, 1.1, -1],
  [156, 45, 0.8, -7],
  [180, 20, 0.95, 1],
  [186, 37, 0.9, -5],
  [212, 29, 0.85, -3],
] as const;

/**
 * Corte del mar frente a la costa: cada buzo cuelga a la profundidad de su curso y el fondo baja con ellos.
 * Es un dibujo: los mismos datos se leen en la lista de abajo.
 */
export function Corte() {
  return (
    <div className="corte" aria-hidden="true">
      <svg className="corte-onda" viewBox="0 0 2400 64" preserveAspectRatio="none">
        <path d="M0 0H2400V57Q2300 65 2200 57T2000 57 1800 57 1600 57 1400 57 1200 57 1000 57 800 57 600 57 400 57 200 57 0 57Z" />
      </svg>
      {/* Un metro por unidad de alto: el fondo queda siempre por debajo de cada buzo. */}
      <svg className="corte-fondo" viewBox="0 0 100 38" preserveAspectRatio="none">
        <path d="M0 16.500C9 15.500 13 19 22 19S33 21 41 23.500 55 24.500 62 29 74 34.500 84 34 95 35 100 34.500V38H0Z" />
        <path d="M0 20C8 19.500 14 22 24 22.500S36 25 45 26.500 57 28.500 64 32.500 78 36 88 35.500 96 36.500 100 36V38H0Z" />
      </svg>
      <svg className="cardumen" viewBox="0 0 230 56">
        {CARDUMEN.map(([x, y, escala, giro]) => (
          <path
            key={`${x}-${y}`}
            d="M0 0C4-3 11-3 15-.6L19-3 18 0 19 3 15 .6C11 3 4 3 0 0Z"
            transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}
          />
        ))}
      </svg>
      <div className="cabos">
        {cursos.map(({ id, metros }) => (
          <div key={id} className="cabo" style={{ '--metros': metros } as CSSProperties}>
            <IconSpeedboat className="lancha" stroke={1.5} />
            <div className="buzo">
              <IconScubaDiving stroke={1.5} />
              <span>{metros} m</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
