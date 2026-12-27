import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { persona, telefono } from '@/contenido/marca';
import { avisos } from '@/contenido/textos/avisos';
import { esIdioma } from '@/dominio/idioma';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Aviso } from '@/secciones/Aviso';

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  return { title: `${avisos[idioma].noExiste.titulo} | ${persona}`, robots: { index: false } };
}

/**
 * La 404. No usa `notFound()`: así Next manda un armazón vacío y sin JavaScript no se vería nada. El
 * proxy sirve esta página, ya escrita, con estado 404.
 */
export default async function NoEncontrada({ params }: Props) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = avisos[idioma];
  return (
    <Aviso idioma={idioma} {...t.noExiste} salidas={['portada']}>
      <a className="boton" href={enlaceWhatsApp(telefono.valor, t.mensaje)}>
        {t.whatsapp}
      </a>
    </Aviso>
  );
}
