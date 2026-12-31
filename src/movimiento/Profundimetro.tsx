'use client';

import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Idioma } from '@/dominio/idioma';
import { metrosEn, type Punto } from '@/dominio/profundidad';
import { SelectorIdioma } from '@/secciones/SelectorIdioma';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

type Parada = { id: string; metros: number; nombre: string };
type Props = {
  etiqueta: string;
  paradas: Parada[];
  idioma: Idioma;
  otroIdioma: string;
  ruta?: string;
  whatsapp: string;
};

/** Lleva a la sección nadando, sin saltar: los metros cambian en el camino. */
function nadar(evento: MouseEvent<HTMLAnchorElement>, id: string) {
  const seccion = document.getElementById(id);
  // Con Ctrl o Mayús se abre en otra pestaña; con menos movimiento, el enlace salta como cualquiera.
  if (!seccion || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  evento.preventDefault();
  // Antes de moverse: así «Atrás» regresa a donde estaba y no a donde llegó.
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  gsap.to(window, {
    // Si alguien mueve la página a medio camino, se queda donde la dejó.
    scrollTo: { y: seccion, autoKill: true },
    // Más lejos tarda más, sin que nadie tenga que esperar.
    duration: gsap.utils.clamp(0.8, 2, Math.abs(seccion.getBoundingClientRect().top) / 4000),
    ease: 'sine.inOut',
    overwrite: true,
    // Al llegar, el enlace de siempre: ajusta la posición y deja el punto de donde sigue Tab.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- es un ancla, no otra página
    onComplete: () => location.assign(`#${id}`),
  });
}

/** Computadora de buceo: marca los metros y se abre para navegar. Sin JavaScript queda como menú. */
export function Profundimetro({ etiqueta, paradas, idioma, otroIdioma, ruta, whatsapp }: Props) {
  const lectura = useRef<HTMLSpanElement>(null);
  const aparato = useRef<HTMLDetailsElement>(null);
  const superficie = paradas[0];
  const [actual, setActual] = useState(superficie?.id);

  useEffect(() => {
    let puntos: Punto[] = [];
    let inicios: { id: string; y: number }[] = [];

    const pintar = () => {
      // Se lee a media pantalla. Al empezar y al terminar, la línea se arrima al borde: así cualquier
      // pantalla, por alta que sea, va de la superficie al fondo.
      const resta = ScrollTrigger.maxScroll(window) - scrollY;
      const y = scrollY + Math.max(Math.min(scrollY, innerHeight / 2), innerHeight - resta);
      const metros = `${Math.round(metrosEn(y, puntos))} m`;
      // Corre en cada cuadro: solo escribe si cambió.
      if (lectura.current && lectura.current.textContent !== metros) lectura.current.textContent = metros;
      const seccion = inicios.findLast((s) => s.y <= y) ?? inicios[0];
      if (seccion) setActual(seccion.id);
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

  useEffect(() => {
    const alTocarFuera = ({ target }: PointerEvent) => {
      if (!aparato.current?.contains(target as Node)) aparato.current?.removeAttribute('open');
    };
    document.addEventListener('pointerdown', alTocarFuera);
    return () => document.removeEventListener('pointerdown', alTocarFuera);
  }, []);

  return (
    <nav aria-label={etiqueta} className="profundimetro">
      <details
        ref={aparato}
        // Al salir con Tab se cierra, para no tapar el enlace que recibe el foco.
        onBlur={({ currentTarget, relatedTarget }) => {
          if (relatedTarget && !currentTarget.contains(relatedTarget)) cerrar();
        }}
        onKeyDown={({ key, currentTarget }) => {
          if (key !== 'Escape') return;
          cerrar();
          currentTarget.querySelector('summary')?.focus();
        }}
      >
        <summary>
          <span className="sr-only">{etiqueta}: </span>
          <span ref={lectura} data-testid="metros">
            {`${superficie?.metros ?? 0} m`}
          </span>
        </summary>
        <ul>
          {paradas.map(({ id, metros, nombre }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === actual ? 'true' : undefined}
                onClick={(e) => {
                  cerrar();
                  nadar(e, id);
                }}
              >
                <span>{metros} m</span> {nombre}
              </a>
            </li>
          ))}
          <li>
            {/* Aquí, porque el encabezado queda arriba: al subir a buscarlo se perdería la sección. */}
            <SelectorIdioma
              idioma={idioma}
              etiqueta={otroIdioma}
              ruta={ruta}
              ancla={actual === superficie?.id ? '' : `#${actual}`}
            />
          </li>
          <li>
            <a href={whatsapp}>WhatsApp</a>
          </li>
        </ul>
      </details>
    </nav>
  );
}
