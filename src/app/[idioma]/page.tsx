import { notFound } from 'next/navigation';
import { temporadas } from '@/contenido';
import { textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { elegirCampana, hoyEnMexico } from '@/dominio/temporadas';
import { Profundimetro } from '@/movimiento/Profundimetro';
import { Destinos } from '@/secciones/Destinos';
import { Encabezado } from '@/secciones/Encabezado';
import { Tramo } from '@/secciones/Estrato';
import { Experiencias } from '@/secciones/Experiencias';
import { LineaDeAgua, Portada } from '@/secciones/Portada';

// La campaña depende de la fecha: se regenera cada hora.
export const revalidate = 3600;

export default async function Pagina({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const hoy = process.env.SITIO_FECHA_PRUEBA ?? hoyEnMexico(new Date());

  return (
    <>
      <Encabezado t={t} idioma={idioma} />
      <main id="contenido">
        <Portada t={t} idioma={idioma} campana={elegirCampana(temporadas, hoy)} />
        <LineaDeAgua t={t} />
        <Experiencias t={t} />
        <Tramo desde={5} hasta={12} />
        <Destinos t={t} />
      </main>
      <Profundimetro
        etiqueta={t.comun.profundimetro}
        idioma={idioma}
        otroIdioma={t.comun.otroIdioma}
        paradas={[
          { id: 'superficie', metros: 0, nombre: t.portada.seccion },
          { id: 'experiencias', metros: 5, nombre: t.experiencias.titulo },
          { id: 'destinos', metros: 12, nombre: t.destinos.titulo },
        ]}
      />
    </>
  );
}
