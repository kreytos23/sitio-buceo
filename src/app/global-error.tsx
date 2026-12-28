'use client';

import { useParams } from 'next/navigation';
import { persona } from '@/contenido/marca';
import { avisos } from '@/contenido/textos/avisos';
import { esIdioma } from '@/dominio/idioma';
import { Fallo } from '@/secciones/Fallo';
import './globals.css';

/** Solo si falla el armazón mismo: por eso trae su propio `<html>`. */
export default function GlobalError({ retry }: { retry: () => void }) {
  const valor = useParams<{ idioma?: string }>()?.idioma ?? '';
  const idioma = esIdioma(valor) ? valor : 'es';
  return (
    <html lang={idioma}>
      {/* Aquí Next no pone los metadatos. */}
      <head>
        <title>{`${avisos[idioma].fallo.titulo} | ${persona}`}</title>
      </head>
      <body>
        <Fallo idioma={idioma} reintentar={retry} />
      </body>
    </html>
  );
}
