import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { experiencias, marca, salidas } from '@/contenido';
import { rutaExpedicion } from '@/contenido/salidas';
import { textos, type Textos } from '@/contenido/textos';
import { esIdioma } from '@/dominio/idioma';
import { hoyEnMexico } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Profundimetro } from '@/movimiento/Profundimetro';
import { Entrada, Otras, tarjetaActividad } from '@/secciones/Actividad';
import { Encabezado } from '@/secciones/Encabezado';
import { Tramo } from '@/secciones/Estrato';
import { SECCIONES } from '@/secciones/estratos';
import { DetallesExpedicion } from '@/secciones/Expedicion';
import { Preguntas } from '@/secciones/Preguntas';
import { metadatos } from '../../metadatos';

type Props = { params: Promise<{ idioma: string; expedicion: string }> };
type Id = keyof Textos['expedicion']['lista'];

const expediciones = salidas.filter((s) => s.expedicion);

export const dynamicParams = false;
export const generateStaticParams = () => expediciones.map(({ id }) => ({ expedicion: id }));

// La fecha se deja de anunciar al pasar: se regenera cada hora, igual que la portada.
export const revalidate = 3600;

async function leer(params: Props['params']) {
  const { idioma, expedicion } = await params;
  const salida = expediciones.find((s) => s.id === expedicion);
  if (!esIdioma(idioma) || !salida?.expedicion) notFound();
  const t = textos[idioma];
  return { idioma, salida, expedicion: salida.expedicion, t, propios: t.expedicion.lista[salida.id as Id] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma, salida, propios } = await leer(params);
  return metadatos(
    idioma,
    rutaExpedicion(salida.id),
    `${propios.titulo} | ${marca.persona}`,
    propios.entrada,
  );
}

export default async function PaginaExpedicion({ params }: Props) {
  const { idioma, salida, expedicion, t, propios } = await leer(params);
  const ruta = rutaExpedicion(salida.id);
  const hoy = process.env.SITIO_FECHA_PRUEBA || hoyEnMexico(new Date());
  const { nombre, mensaje } = t.salidas.lista[salida.id];
  const { menu } = t.actividad;
  const otra = expediciones.find((s) => s.id !== salida.id)!;

  return (
    <>
      <Encabezado t={t} idioma={idioma} ruta={ruta} />
      <main id="contenido">
        <Entrada
          titulo={propios.titulo}
          entrada={propios.entrada}
          mensaje={mensaje}
          foto={expedicion.foto}
          volver={{ href: `/${idioma}#destinos`, texto: t.expedicion.volver }}
          t={t}
        />
        <Tramo desde="experiencias" hasta="galeria" />
        <DetallesExpedicion salida={salida} textos={propios} t={t} idioma={idioma} hoy={hoy} />
        <Tramo desde="galeria" hasta="preguntas" />
        <Preguntas t={t} solo={expedicion.preguntas} />
        <Tramo desde="preguntas" hasta="contacto" />
        {/* La otra expedición y las tres primeras actividades que no repitan su foto: cuatro, como la cuadrícula. */}
        <Otras
          tarjetas={[
            {
              href: `/${idioma}${rutaExpedicion(otra.id)}`,
              foto: otra.expedicion!.foto,
              nombre: t.salidas.lista[otra.id].nombre,
              lugar: t.salidas.lista[otra.id].lugar,
            },
            ...experiencias
              .filter((e) => e.foto !== otra.expedicion!.foto)
              .slice(0, 3)
              .map((e) => tarjetaActividad(e, t, idioma)),
          ]}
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
          { id: 'actividad', nombre, metros: SECCIONES.experiencias },
          { id: 'detalles', nombre: menu.detalles, metros: SECCIONES.galeria },
          { id: 'preguntas', nombre: t.menu.preguntas, metros: SECCIONES.preguntas },
          { id: 'otras', nombre: menu.otras, metros: SECCIONES.contacto },
        ]}
        whatsapp={enlaceWhatsApp(marca.telefono.valor, mensaje)}
      />
    </>
  );
}
