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
import { SECCIONES, type Seccion } from '@/secciones/estratos';
import { LineaDeAgua, Portada } from '@/secciones/Portada';

// La campaña depende de la fecha: se regenera cada hora.
export const revalidate = 3600;

const parada = (id: Seccion, nombre: string) => ({ id, nombre, metros: SECCIONES[id] });

export default async function Pagina({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();
  const t = textos[idioma];
  const hoy = process.env.SITIO_FECHA_PRUEBA || hoyEnMexico(new Date());

  return (
    <>
      <Encabezado t={t} idioma={idioma} />
      <main id="contenido">
        <Portada t={t} idioma={idioma} campana={elegirCampana(temporadas, hoy)} />
        <LineaDeAgua t={t} />
        <Experiencias t={t} idioma={idioma} />
        <Tramo desde="experiencias" hasta="destinos" />
        <Destinos t={t} />
      </main>
      <Profundimetro
        etiqueta={t.comun.profundimetro}
        idioma={idioma}
        otroIdioma={t.comun.otroIdioma}
        paradas={[
          parada('superficie', t.portada.seccion),
          parada('experiencias', t.experiencias.titulo),
          parada('destinos', t.destinos.titulo),
        ]}
      />
    </>
  );
}
