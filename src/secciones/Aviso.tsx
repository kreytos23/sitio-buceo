import type { ReactNode } from 'react';
import { persona, telefono } from '@/contenido/marca';
import { avisos } from '@/contenido/textos/avisos';
import type { Idioma } from '@/dominio/idioma';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Estrato } from './Estrato';

type Props = {
  idioma: Idioma;
  titulo: string;
  texto: string;
  /** La acción principal; debajo siempre quedan las dos salidas. */
  children: ReactNode;
  /** Las salidas que la acción principal no cubre. */
  salidas: ('portada' | 'whatsapp')[];
};

/** Pantalla de «aquí no hay página»: en la superficie, con el agua quieta debajo. */
export function Aviso({ idioma, titulo, texto, children, salidas }: Props) {
  const t = avisos[idioma];
  const enlaces = {
    portada: { href: `/${idioma}`, nombre: t.volver },
    whatsapp: { href: enlaceWhatsApp(telefono.valor, t.mensaje), nombre: t.whatsapp },
  };
  return (
    <main id="contenido" className="pantalla-aviso">
      <title>{`${titulo} | ${persona}`}</title>
      <Estrato id="superficie">
        <div className="contenedor">
          <p className="firma">{persona}</p>
          <h1 className="titulo titulo-seccion">{titulo}</h1>
          <p className="entrada">{texto}</p>
          <div className="salidas-aviso">
            {children}
            {salidas.map((salida) => (
              <a key={salida} className="enlace" href={enlaces[salida].href}>
                {enlaces[salida].nombre}
              </a>
            ))}
          </div>
        </div>
      </Estrato>
      <div className="agua-quieta" aria-hidden="true">
        <svg viewBox="0 0 800 60" preserveAspectRatio="none">
          <path d="M0 0H800V30C750 52 650 52 600 30S450 8 400 30S250 52 200 30S50 8 0 30Z" />
        </svg>
      </div>
    </main>
  );
}
