import type { Metadata } from 'next';
import { Cormorant_Garamond, Mulish } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { textos } from '@/contenido/textos';
import { esIdioma, IDIOMAS } from '@/dominio/idioma';
import { esPublico } from '@/dominio/lanzamiento';
import { urlBase } from '@/dominio/sitio';
import '../globals.css';

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--fuente-cormorant' });
const mulish = Mulish({ subsets: ['latin'], variable: '--fuente-mulish' });

type Props = { params: Promise<{ idioma: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => IDIOMAS.map((idioma) => ({ idioma }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  const { titulo, descripcion } = textos[idioma].meta;
  return {
    metadataBase: new URL(urlBase()),
    title: titulo,
    description: descripcion,
    robots: esPublico() ? undefined : { index: false, follow: false },
  };
}

export default async function Documento({ children, params }: Props & { children: ReactNode }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  return (
    <html lang={idioma} className={`${cormorant.variable} ${mulish.variable}`}>
      <body>
        <a className="saltar" href="#contenido">
          {textos[idioma].comun.saltar}
        </a>
        {children}
      </body>
    </html>
  );
}
