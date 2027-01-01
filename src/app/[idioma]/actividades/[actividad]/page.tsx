import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { experiencias, marca, preguntas } from '@/contenido';
import { rutaActividad } from '@/contenido/experiencias';
import { textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { hoyEnMexico } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Profundimetro } from '@/movimiento/Profundimetro';
import { Detalles, Entrada, Otras, tarjetaActividad } from '@/secciones/Actividad';
import { Cursos } from '@/secciones/Cursos';
import { Encabezado } from '@/secciones/Encabezado';
import { Tramo } from '@/secciones/Estrato';
import { SECCIONES } from '@/secciones/estratos';
import { Preguntas } from '@/secciones/Preguntas';
import { metadatos } from '../../metadatos';

type Props = { params: Promise<{ idioma: string; actividad: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => experiencias.map(({ id }) => ({ actividad: id }));

// La temporada depende de la fecha: se regenera cada hora, igual que la portada.
export const revalidate = 3600;

async function leer(params: Props['params']) {
  const { idioma, actividad } = await params;
  const experiencia = experiencias.find((e) => e.id === actividad);
  if (!esIdioma(idioma) || !experiencia) notFound();
  return { idioma, experiencia, t: textos[idioma] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma, experiencia, t } = await leer(params);
  const { titulo, entrada } = t.actividad.lista[experiencia.id];
  return metadatos(idioma, rutaActividad(experiencia.id), `${titulo} | ${marca.persona}`, entrada);
}

export default async function Actividad({ params }: Props) {
  const { idioma, experiencia, t } = await leer(params);
  const ruta = rutaActividad(experiencia.id);
  const hoy = process.env.SITIO_FECHA_PRUEBA || hoyEnMexico(new Date());
  const { menu } = t.actividad;
  const conCursos = experiencia.id === 'cursos';
  const conPreguntas = preguntas.some((p) => experiencia.preguntas.includes(p.id));
  // Lo último antes de subir: de ahí sale el color con el que empieza el ascenso.
  const fondo = conCursos ? 'cursos' : 'galeria';

  return (
    <>
      <Encabezado t={t} idioma={idioma} ruta={ruta} />
      <main id="contenido">
        <Entrada
          titulo={t.actividad.lista[experiencia.id].titulo}
          entrada={t.actividad.lista[experiencia.id].entrada}
          mensaje={t.experiencias.lista[experiencia.id].mensaje}
          foto={experiencia.foto}
          volver={{ href: `/${idioma}#experiencias`, texto: t.actividad.volver }}
          t={t}
        />
        <Tramo desde="experiencias" hasta="galeria" />
        <Detalles experiencia={experiencia} t={t} idioma={idioma} hoy={hoy} />
        {conCursos && (
          <>
            <Tramo desde="galeria" hasta="cursos" />
            <Cursos t={t} />
          </>
        )}
        {conPreguntas && (
          <>
            <Tramo desde={fondo} hasta="preguntas" />
            <Preguntas t={t} solo={experiencia.preguntas} />
          </>
        )}
        <Tramo desde={conPreguntas ? 'preguntas' : fondo} hasta="contacto" />
        <Otras
          tarjetas={experiencias
            .filter((e) => e.id !== experiencia.id)
            .map((e) => tarjetaActividad(e, t, idioma))}
          ruta={ruta}
          t={t}
          idioma={idioma}
        />
      </main>
      <Profundimetro
        etiqueta={t.comun.profundimetro}
        idioma={idioma}
        otroIdioma={t.comun.otroIdioma}
        ruta={ruta}
        paradas={[
          {
            id: 'actividad',
            nombre: t.experiencias.lista[experiencia.id].nombre,
            metros: SECCIONES.experiencias,
          },
          { id: 'detalles', nombre: menu.detalles, metros: SECCIONES.galeria },
          ...(conCursos ? [{ id: 'cursos', nombre: t.menu.cursos, metros: SECCIONES.cursos }] : []),
          ...(conPreguntas
            ? [{ id: 'preguntas', nombre: t.menu.preguntas, metros: SECCIONES.preguntas }]
            : []),
          { id: 'otras', nombre: menu.otras, metros: SECCIONES.contacto },
        ]}
        whatsapp={enlaceWhatsApp(marca.telefono.valor, t.experiencias.lista[experiencia.id].mensaje)}
      />
    </>
  );
}
