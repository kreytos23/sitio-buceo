'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { carril: string; anteriores: string; siguientes: string };

/** Para quien usa ratón: deslizar no es una opción. Si todo cabe, no aparecen. */
export function Flechas({ carril, anteriores, siguientes }: Props) {
  const caja = useRef<HTMLElement | null>(null);
  const [inicio, setInicio] = useState(true);
  const [fin, setFin] = useState(true);

  useEffect(() => {
    const el = (caja.current = document.getElementById(carril)!);
    const medir = () => {
      setInicio(el.scrollLeft <= 1);
      setFin(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
    };
    // La lista también cambia de ancho: al filtrar.
    const medidor = new ResizeObserver(medir);
    medidor.observe(el);
    medidor.observe(el.firstElementChild!);
    el.addEventListener('scroll', medir, { passive: true });
    return () => {
      medidor.disconnect();
      el.removeEventListener('scroll', medir);
    };
  }, [carril]);

  const correr = (sentido: 1 | -1) => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    caja.current?.scrollBy({
      left: sentido * caja.current.clientWidth * 0.6,
      behavior: quieto ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="flechas" hidden={inicio && fin}>
      {/* `aria-disabled` y no `disabled`: al llegar a la orilla el foco no se pierde. */}
      <button type="button" aria-label={anteriores} aria-disabled={inicio} onClick={() => correr(-1)} />
      <button type="button" aria-label={siguientes} aria-disabled={fin} onClick={() => correr(1)} />
    </div>
  );
}
