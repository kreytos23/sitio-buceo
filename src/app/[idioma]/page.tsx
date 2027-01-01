import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { experiencias, marca, temporadas } from '@/contenido';
import { rutaActividad } from '@/contenido/experiencias';
import { textos, type Textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { elegirCampana, formatearDia, hoyEnMexico } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Profundimetro } from '@/movimiento/Profundimetro';
import { AvisoTemporada } from '@/secciones/AvisoTemporada';
import { Club } from '@/secciones/Club';
import { Contacto } from '@/secciones/Contacto';
import { Cursos } from '@/secciones/Cursos';
import { David } from '@/secciones/David';
import { Destinos } from '@/secciones/Destinos';
import { Encabezado } from '@/secciones/Encabezado';
import { Tramo } from '@/secciones/Estrato';
import { Experiencias } from '@/secciones/Experiencias';
import { Galeria } from '@/secciones/Galeria';
import { SECCIONES, type Seccion } from '@/secciones/estratos';
import { LineaDeAgua, Portada } from '@/secciones/Portada';
import { Noticias } from '@/secciones/Noticias';
import { Preguntas } from '@/secciones/Preguntas';
import { Resenas } from '@/secciones/Resenas';
import { Seguridad } from '@/secciones/Seguridad';
import { metadatos } from './metadatos';

// La campaña depende de la fecha: se regenera cada hora.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ idioma: string }>;
}): Promise<Metadata> {
  const { idioma } = await params;
  if (!esIdioma(idioma)) return {};
  const { titulo, descripcion } = textos[idioma].meta;
  return metadatos(idioma, '', titulo, descripcion);
}

export default async function Pagina({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const hoy = process.env.SITIO_FECHA_PRUEBA || hoyEnMexico(new Date());

  const campana = elegirCampana(temporadas, hoy);
  const abierta = campana.tipo === 'activa' ? campana.temporada : undefined;
  const deTemporada = abierta && experiencias.find((e) => e.temporada === abierta.id);

  return (
    <>
      <Encabezado t={t} idioma={idioma} />
      <main id="contenido">
        <Portada t={t} idioma={idioma} campana={campana} />
        <LineaDeAgua t={t} />
        <Experiencias t={t} idioma={idioma} />
        <Tramo desde="experiencias" hasta="galeria" />
        <Galeria t={t} />
        <Tramo desde="galeria" hasta="destinos" />
        <Destinos t={t} idioma={idioma} hoy={hoy} />
        <Tramo desde="destinos" hasta="david" />
        <David t={t} />
        <Tramo desde="david" hasta="cursos" />
        <Cursos t={t} />
        <Tramo desde="cursos" hasta="seguridad" />
        <Seguridad t={t} />
        <Tramo desde="seguridad" hasta="club" />
        <Club t={t} />
        <Tramo desde="club" hasta="resenas" />
        <Resenas t={t} />
        <Tramo desde="resenas" hasta="noticias" />
        <Noticias t={t} idioma={idioma} />
        <Tramo desde="noticias" hasta="preguntas" />
        <Preguntas t={t} />
        <Tramo desde="preguntas" hasta="contacto" />
        <Contacto t={t} idioma={idioma} />
      </main>
      {abierta && deTemporada && (
        <AvisoTemporada
          temporada={`${abierta.id} ${abierta.fin}`}
          texto={t.campanas[abierta.id as keyof Textos['campanas']].aviso.replace(
            '{fin}',
            formatearDia(abierta.fin, idioma),
          )}
          href={`/${idioma}${rutaActividad(deTemporada.id)}`}
          cerrar={t.comun.cerrarAviso}
        />
      )}
      <Profundimetro
        etiqueta={t.comun.profundimetro}
        idioma={idioma}
        otroIdioma={t.comun.otroIdioma}
        paradas={(Object.keys(SECCIONES) as Seccion[]).map((id) => ({
          id,
          nombre: t.menu[id],
          metros: SECCIONES[id],
        }))}
        whatsapp={enlaceWhatsApp(marca.telefono.valor, t.general.mensaje)}
      />
    </>
  );
}
