'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { metrosEn, type Punto } from '@/dominio/profundidad';

gsap.registerPlugin(ScrollTrigger);

type Parada = { id: string; metros: number; nombre: string };

/** Computadora de buceo: marca los metros y se abre para navegar. Sin JavaScript queda como menú. */
export function Profundimetro({ etiqueta, paradas }: { etiqueta: string; paradas: Parada[] }) {
  const lectura = useRef<HTMLSpanElement>(null);
  const aparato = useRef<HTMLDetailsElement>(null);
  const [actual, setActual] = useState(paradas[0]?.id);

  useEffect(() => {
    let puntos: Punto[] = [];
    let inicios: { id: string; y: number }[] = [];

    const pintar = () => {
      // Se lee a media pantalla; al empezar, desde el borde de arriba, para marcar 0 m en cualquier pantalla.
      const y = scrollY + Math.min(scrollY, innerHeight / 2);
      if (lectura.current) lectura.current.textContent = `${Math.round(metrosEn(y, puntos))} m`;
      const seccion = inicios.findLast((s) => s.y <= y) ?? inicios[0];
      if (!seccion) return;
      setActual(seccion.id);
      // Al cambiar de idioma se vuelve a la misma sección.
      const selector = document.querySelector<HTMLAnchorElement>('[data-selector-idioma]');
      const ancla = seccion === inicios[0] ? '' : `#${seccion.id}`;
      selector?.setAttribute('href', `${selector.pathname}${ancla}`);
    };

    const medir = () => {
      const cajas = paradas.flatMap(({ id, metros }) => {
        const caja = document.getElementById(id)?.getBoundingClientRect();
        return caja ? [{ id, metros, y: caja.top + scrollY, fin: caja.bottom + scrollY }] : [];
      });
      inicios = cajas;
      // Dos puntos por sección: dentro no cambia la profundidad, solo en los tramos.
      puntos = cajas.flatMap(({ metros, y, fin }) => [
        { y, metros },
        { y: fin, metros },
      ]);
      // Si la página creció (letra más grande), el final del recorrido también cambió.
      recorrido.refresh();
      pintar();
    };

    // Los metros se escriben en el nodo, no en el estado: cambian en cada cuadro.
    const recorrido = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pintar });
    const tamano = new ResizeObserver(medir);
    tamano.observe(document.body);
    return () => {
      recorrido.kill();
      tamano.disconnect();
    };
  }, [paradas]);

  const cerrar = () => aparato.current?.removeAttribute('open');

  return (
    <nav aria-label={etiqueta} className="profundimetro">
      <details
        ref={aparato}
        // Al salir con Tab se cierra, para no tapar el enlace que recibe el foco.
        onBlur={({ currentTarget, relatedTarget }) => {
          if (relatedTarget && !currentTarget.contains(relatedTarget)) cerrar();
        }}
      >
        <summary>
          <span className="sr-only">{etiqueta}: </span>
          <span ref={lectura} data-testid="metros">
            {`${paradas[0]?.metros ?? 0} m`}
          </span>
        </summary>
        <ul>
          {paradas.map(({ id, metros, nombre }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={id === actual ? 'true' : undefined} onClick={cerrar}>
                <span>{metros} m</span> {nombre}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
