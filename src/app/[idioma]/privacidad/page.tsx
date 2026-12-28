import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { marca } from '@/contenido';
import { textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { ConDomicilio } from '@/secciones/ConDomicilio';
import { Encabezado } from '@/secciones/Encabezado';
import { Estrato } from '@/secciones/Estrato';
import { metadatos } from '../metadatos';

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  const { titulo, descripcion } = textos[idioma].privacidad;
  return metadatos(idioma, '/privacidad', `${titulo} | ${marca.persona}`, descripcion);
}

/** El aviso de privacidad integral (LFPDPPP, art. 15). */
export default async function Privacidad({ params }: Props) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const aviso = t.privacidad;

  return (
    <>
      <Encabezado t={t} idioma={idioma} ruta="/privacidad" />
      <main id="contenido">
        <Estrato id="superficie" className="legal">
          <div className="contenedor columna">
            <h1 className="titulo titulo-seccion">{aviso.titulo}</h1>
            <p>{aviso.fecha}</p>
            {Object.entries(aviso.apartados).map(([clave, { titulo, parrafos }]) => (
              <section key={clave}>
                <h2>{titulo}</h2>
                {parrafos.map((parrafo) => (
                  <p key={parrafo}>
                    <ConDomicilio texto={parrafo} t={aviso} />
                  </p>
                ))}
              </section>
            ))}
            <nav>
              <a className="enlace" href={enlaceWhatsApp(marca.telefono.valor, aviso.mensaje)}>
                {aviso.whatsapp}
              </a>
              <a className="enlace" href={`/${idioma}`}>
                {aviso.volver}
              </a>
            </nav>
          </div>
        </Estrato>
      </main>
    </>
  );
}
