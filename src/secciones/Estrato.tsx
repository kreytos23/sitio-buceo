import type { CSSProperties, ReactNode } from 'react';
import { ESTRATOS, SECCIONES, type Seccion } from './estratos';

type Props = {
  id: Seccion;
  /** El `id` en la página, si no es el de la sección: presta solo la profundidad. */
  ancla?: string;
  className?: string;
  children: ReactNode;
};

export function Estrato({ id, ancla = id, className = '', children }: Props) {
  const e = ESTRATOS[SECCIONES[id]];
  const variables = {
    '--inicio': e.inicio,
    '--fin': e.fin,
    '--texto': e.texto,
    '--accion': e.accion,
    '--accion-texto': e.accionTexto,
    '--ancho-titulo': `${e.ancho}%`,
  } as CSSProperties;
  return (
    <section id={ancla} className={`estrato ${className}`} style={variables}>
      {children}
    </section>
  );
}

/** Transición entre dos secciones. Nunca lleva texto: a media transición no habría contraste. */
export function Tramo({ desde, hasta }: { desde: Seccion; hasta: Seccion }) {
  const variables = {
    '--inicio': ESTRATOS[SECCIONES[desde]].fin,
    '--fin': ESTRATOS[SECCIONES[hasta]].inicio,
  } as CSSProperties;
  // Subir se hace despacio: el tramo que regresa a la luz mide el doble.
  const ascenso = SECCIONES[hasta] < SECCIONES[desde] ? ' ascenso' : '';
  return <div aria-hidden="true" className={`tramo${ascenso}`} style={variables} />;
}
