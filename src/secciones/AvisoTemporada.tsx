'use client';

import { IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

/** Guarda qué temporada se cerró: el aviso de la siguiente sí vuelve a salir. No sale del navegador. */
const CLAVE = 'aviso-cerrado';

const cerrado = (temporada: string) => {
  try {
    return localStorage.getItem(CLAVE) === temporada;
  } catch {
    return false;
  }
};

type Props = { temporada: string; texto: string; href: string; cerrar: string };

/**
 * Aviso pequeño que no tapa la página. Falta en la portada, que ya anuncia lo mismo, y en el contacto,
 * donde quedaría encima del formulario y del pie. Sin JavaScript no sale: basta la portada.
 */
export function AvisoTemporada({ temporada, texto, href, cerrar }: Props) {
  const [visible, setVisible] = useState(false);
  const [quitado, setQuitado] = useState(false);

  useEffect(() => {
    if (quitado || cerrado(temporada)) return;
    const alaVista = new Map<Element, boolean>();
    const observador = new IntersectionObserver((entradas) => {
      for (const { target, isIntersecting } of entradas) alaVista.set(target, isIntersecting);
      setVisible(![...alaVista.values()].includes(true));
    });
    for (const id of ['superficie', 'contacto']) {
      const seccion = document.getElementById(id);
      if (seccion) observador.observe(seccion);
    }
    return () => observador.disconnect();
  }, [temporada, quitado]);

  if (!visible || quitado) return null;

  return (
    <div className="aviso-temporada">
      <div>
        <a href={href}>{texto}</a>
        <button
          type="button"
          aria-label={cerrar}
          onClick={() => {
            setQuitado(true);
            try {
              localStorage.setItem(CLAVE, temporada);
            } catch {
              // Se cierra igual; solo no se recuerda.
            }
          }}
        >
          <IconX aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
