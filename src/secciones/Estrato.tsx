import type { CSSProperties, ReactNode } from 'react';
import { ESTRATOS, type Metros } from './estratos';

type Props = { id: string; metros: Metros; className?: string; children: ReactNode };

export function Estrato({ id, metros, className = '', children }: Props) {
  const e = ESTRATOS[metros];
  const variables = {
    '--inicio': e.inicio,
    '--fin': e.fin,
    '--texto': e.texto,
    '--accion': e.accion,
    '--accion-texto': e.accionTexto,
    '--ancho-titulo': `${e.ancho}%`,
  } as CSSProperties;
  return (
    <section id={id} data-metros={metros} className={`estrato ${className}`} style={variables}>
      {children}
    </section>
  );
}

/** Transición entre dos profundidades. Nunca lleva texto: a media transición no habría contraste. */
export function Tramo({ desde, hasta }: { desde: Metros; hasta: Metros }) {
  const variables = { '--inicio': ESTRATOS[desde].fin, '--fin': ESTRATOS[hasta].inicio } as CSSProperties;
  return <div aria-hidden="true" className="tramo" style={variables} />;
}
