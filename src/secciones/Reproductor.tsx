'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { Textos } from '@/contenido/textos';

/** Lo que se espera a Instagram antes de avisar. */
const ESPERA_MS = 8000;

/** `false` en el servidor y sin JavaScript: el botón solo existe donde puede hacer algo. */
const useConScript = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

type Props = {
  reel: string;
  pie: string;
  origen: string;
  textos: Pick<Textos['galeria'], 'reproducir' | 'cargando' | 'lento' | 'abrir'>;
  /** La foto, que viene del servidor. */
  children: ReactNode;
};

/** Cambia la foto por el video de Instagram solo cuando se pide: antes no sale nada hacia allá. */
export function Reproductor({ reel, pie, origen, textos, children }: Props) {
  const [pidio, setPidio] = useState(false);
  const [estado, setEstado] = useState<'cargando' | 'lento' | 'listo'>('cargando');
  const video = useRef<HTMLIFrameElement>(null);
  const conScript = useConScript();

  useEffect(() => {
    if (!pidio) return;
    video.current?.focus();
    // Si ya llegó, se queda como está.
    const aviso = setTimeout(() => setEstado((e) => (e === 'cargando' ? 'lento' : e)), ESPERA_MS);
    // Oculto por el filtro seguiría sonando: se quita.
    const alFiltrar = () => {
      // Sin cajas es que está oculto.
      if (video.current?.getClientRects().length) return;
      setPidio(false);
      setEstado('cargando');
    };
    document.addEventListener('change', alFiltrar);
    return () => {
      clearTimeout(aviso);
      document.removeEventListener('change', alFiltrar);
    };
  }, [pidio]);

  return (
    <>
      <div className="marco">
        {pidio ? (
          <iframe
            ref={video}
            src={`https://www.instagram.com/reel/${reel}/embed/`}
            title={pie}
            allow="autoplay; encrypted-media; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setEstado('listo')}
          />
        ) : (
          children
        )}
        {/* Siempre presente: un lector de pantalla solo anuncia lo que cambia dentro. */}
        <p role="status" className="estado-video">
          {pidio && estado !== 'listo' ? textos[estado] : ''}
        </p>
      </div>
      <p className="pie">{pie}</p>
      <div className="acciones">
        {conScript && (
          // Al reproducir se esconde pero conserva su sitio: la ficha no cambia de alto.
          <button
            type="button"
            className={`boton reproducir${pidio ? ' invisible' : ''}`}
            aria-label={`${textos.reproducir}: ${pie}`}
            onClick={() => setPidio(true)}
          >
            {textos.reproducir}
          </button>
        )}
        <a className="enlace" href={origen} aria-label={`${textos.abrir}: ${pie}`}>
          {textos.abrir}
        </a>
      </div>
    </>
  );
}
