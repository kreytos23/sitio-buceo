import {
  IconAnchor,
  IconArrowBarToDown,
  IconArrowLeft,
  IconBrandWhatsapp,
  IconCake,
  IconCalendarEvent,
  IconClock,
  IconListCheck,
  IconMapPin,
  IconUsersGroup,
} from '@tabler/icons-react';
import Image from 'next/image';
import { experiencias, fotos, marca, temporadas, videos } from '@/contenido';
import { rutaActividad, type Experiencia } from '@/contenido/experiencias';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { elegirCampana, formatearRango } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Titulo } from '@/movimiento/Titulo';
import { Preguntar } from './Contratar';
import { Estrato } from './Estrato';
import { Pie } from './Pie';
import { Reproductor } from './Reproductor';
import { textosVideo } from './textosVideo';

type Props = { experiencia: Experiencia; t: Textos; idioma: Idioma };

export const nombreLugar = ({ lugar }: Experiencia, { experiencias: e }: Textos) =>
  lugar.estado === 'confirmado' ? e.lugares[lugar.valor] : e.lugarPorConfirmar;

/** La onda bajo el encabezado de las páginas interiores. */
export const Orilla = () => (
  <svg className="orilla" viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 0H800V30C750 52 650 52 600 30S450 8 400 30S250 52 200 30S50 8 0 30Z" />
  </svg>
);

/** Lo primero que se ve: qué es, cómo preguntar y el video de David. */
export function Entrada({ experiencia, t, idioma }: Props) {
  const { id, foto: idFoto } = experiencia;
  const { titulo, entrada } = t.actividad.lista[id];
  const foto = fotos[idFoto];
  const g = t.galeria;
  const video = videos.find((v) => v.id === idFoto)!;
  return (
    <Estrato id="experiencias" ancla="actividad" className="actividad">
      <Orilla />
      <div className="contenedor actividad-rejilla">
        <div>
          <a className="enlace con-icono" href={`/${idioma}#experiencias`}>
            <IconArrowLeft aria-hidden="true" />
            {t.actividad.volver}
          </a>
          <Titulo como="h1" className="titulo titulo-actividad">
            {titulo}
          </Titulo>
          <p className="entrada">{entrada}</p>
          <a
            className="boton con-icono"
            href={enlaceWhatsApp(marca.telefono.valor, t.experiencias.lista[id].mensaje)}
          >
            <IconBrandWhatsapp aria-hidden="true" />
            {t.comun.preguntar}
          </a>
        </div>
        <div className="actividad-video">
          {/* Antes del botón: se lee antes de pulsar. */}
          {'reel' in video && <p className="privacidad">{g.aviso}</p>}
          <Reproductor fuente={video} pie={g.pies[idFoto]} textos={textosVideo(t)}>
            <Image
              src={foto.src}
              width={foto.ancho}
              height={foto.alto}
              alt={t.fotos[idFoto]}
              sizes="22rem"
              preload
            />
          </Reproductor>
        </div>
      </div>
    </Estrato>
  );
}

/** `hoy` es AAAA-MM-DD: una temporada terminada ya no se anuncia. */
export function Detalles({ experiencia, t, idioma, hoy }: Props & { hoy: string }) {
  const { id, encuentro, temporada, inmersion, duracion } = experiencia;
  const conEncuentro = encuentro.estado === 'confirmado';
  const { hasta, edad } = t.cursos;
  const pendientes = [
    ...(conEncuentro ? [] : [t.actividad.pendientes.encuentro]),
    ...(duracion && !duracion.valor ? [t.actividad.pendientes.duracion] : []),
  ];
  const campana = elegirCampana(
    temporadas.filter((x) => x.id === temporada),
    hoy,
  );
  const datos = [
    { Icono: IconMapPin, texto: nombreLugar(experiencia, t) },
    ...(conEncuentro ? [{ Icono: IconAnchor, texto: t.actividad.encuentro }] : []),
    {
      Icono: IconCalendarEvent,
      texto:
        campana.tipo === 'general'
          ? t.destinos.fechas
          : t.actividad.temporada.replace(
              '{rango}',
              formatearRango(campana.temporada.inicio, campana.temporada.fin, idioma),
            ),
    },
    ...(duracion?.valor ? [{ Icono: IconClock, texto: t.cursos.lista[duracion.valor].duracion }] : []),
    ...(inmersion
      ? [
          { Icono: IconUsersGroup, texto: t.actividad.grupo },
          { Icono: IconCake, texto: `${edad.antes} ${inmersion.edad} ${edad.despues}` },
          { Icono: IconArrowBarToDown, texto: `${hasta.antes} ${inmersion.metros} ${hasta.despues}` },
        ]
      : []),
    {
      Icono: IconListCheck,
      texto: id === 'safari' ? `${t.actividad.incluye} ${t.actividad.noIncluye}` : t.actividad.incluye,
    },
  ];
  return (
    <Estrato id="galeria" ancla="detalles">
      <div className="contenedor detalles">
        <div>
          <Titulo className="titulo titulo-seccion">{t.actividad.detalles}</Titulo>
          <p className="entrada">{t.actividad.lista[id].detalle}</p>
        </div>
        <div className="ficha">
          <ul role="list">
            {datos.map(({ Icono, texto }) => (
              <li key={texto} className="dato">
                <Icono aria-hidden="true" />
                <p>{texto}</p>
              </li>
            ))}
          </ul>
          {pendientes.length > 0 && (
            <p>
              {t.comun.porConfirmar}: {pendientes.join(', ')}.
            </p>
          )}
          <Preguntar
            nombre={t.experiencias.lista[id].nombre}
            mensaje={t.experiencias.lista[id].mensaje}
            t={t}
          />
        </div>
      </div>
    </Estrato>
  );
}

/** De vuelta en la superficie: las otras cuatro y el pie. */
export function OtrasActividades({
  actual,
  t,
  idioma,
}: {
  actual: Experiencia['id'];
  t: Textos;
  idioma: Idioma;
}) {
  return (
    <Estrato id="contacto" ancla="otras" className="contacto">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.actividad.otras}</Titulo>
        <ul className="otras" role="list">
          {experiencias
            .filter((e) => e.id !== actual)
            .map((e) => {
              const { src, ancho, alto } = fotos[e.foto];
              return (
                <li key={e.id}>
                  <a href={`/${idioma}${rutaActividad(e.id)}`}>
                    <Image
                      src={src}
                      width={ancho}
                      height={alto}
                      alt=""
                      sizes="(min-width: 64rem) 23vw, 45vw"
                    />
                    <span>{t.experiencias.lista[e.id].nombre}</span>
                  </a>
                  <p>{nombreLugar(e, t)}</p>
                </li>
              );
            })}
        </ul>
      </div>
      <Pie t={t} idioma={idioma} ruta={rutaActividad(actual)} ancla="#otras" />
    </Estrato>
  );
}
