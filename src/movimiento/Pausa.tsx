'use client';

import { pausar, usePausa } from './estadoPausa';

/**
 * El oleaje, los rayos y las partículas no paran solos (WCAG 2.2.2). Lo detiene el CSS, que mira
 * `aria-pressed`; las partículas, `Particulas.tsx`.
 */
export function Pausa({ nombre }: { nombre: string }) {
  const pausado = usePausa();
  // Sin JavaScript no haría nada: no se ofrece.
  if (pausado === null) return null;
  return (
    <button type="button" className="pausa" aria-pressed={pausado} onClick={() => pausar(!pausado)}>
      {nombre}
    </button>
  );
}
