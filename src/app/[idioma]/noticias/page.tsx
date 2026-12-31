import { IconArrowLeft } from '@tabler/icons-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { fotos, marca, noticias } from '@/contenido';
import { rutaActividad } from '@/contenido/experiencias';
import { RUTA_NOTICIAS } from '@/contenido/noticias';
import { textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { formatearFecha } from '@/dominio/temporadas';
import { Orilla } from '@/secciones/Actividad';
import { Encabezado } from '@/secciones/Encabezado';
import { Estrato, Tramo } from '@/secciones/Estrato';
import { Pie } from '@/secciones/Pie';
import { metadatos } from '../metadatos';

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  const { titulo, descripcion } = textos[idioma].noticias;
  return metadatos(idioma, RUTA_NOTICIAS, `${titulo} | ${marca.persona}`, descripcion);
}

export default async function PaginaNoticias({ params }: Props) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const n = t.noticias;

  return (
    <>
      <Encabezado t={t} idioma={idioma} ruta={RUTA_NOTICIAS} />
      <main id="contenido">
        <Estrato id="experiencias" ancla="noticias" className="actividad">
          <Orilla />
          <div className="contenedor">
            <a className="enlace con-icono" href={`/${idioma}`}>
              <IconArrowLeft aria-hidden="true" />
              {t.privacidad.volver}
            </a>
            <h1 className="titulo titulo-actividad">{n.titulo}</h1>
            {noticias.map(({ id, fecha, foto, fuente, actividad }, i) => {
              const { titulo, texto, fuente: nombreFuente } = n.lista[id];
              const imagen = foto && fotos[foto];
              return (
                <article key={id} id={id} className="nota-completa">
                  {imagen && (
                    <figure>
                      <Image
                        src={imagen.src}
                        width={imagen.ancho}
                        height={imagen.alto}
                        alt={t.fotos[foto]}
                        sizes="(min-width: 48rem) 22rem, 92vw"
                        preload={i === 0}
                      />
                      <figcaption>{t.galeria.pies[foto]}</figcaption>
                    </figure>
                  )}
                  <div>
                    <time dateTime={fecha}>{formatearFecha(fecha, idioma)}</time>
                    <h2>{titulo}</h2>
                    <p>{texto}</p>
                    <div className="acciones">
                      <a className="enlace" href={`/${idioma}${rutaActividad(actividad)}`}>
                        {t.experiencias.lista[actividad].nombre}
                      </a>
                      <a
                        className="enlace"
                        href={fuente}
                        aria-label={`${t.comun.fuente}: ${nombreFuente}. ${titulo}`}
                      >
                        {t.comun.fuente}: {nombreFuente}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Estrato>
        <Tramo desde="experiencias" hasta="contacto" />
        <Estrato id="contacto" ancla="pie" className="contacto">
          <Pie t={t} idioma={idioma} ruta={RUTA_NOTICIAS} ancla="" />
        </Estrato>
      </main>
    </>
  );
}
