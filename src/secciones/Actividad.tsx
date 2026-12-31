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
import type { ComponentType } from 'react';
import { fotos, marca, salidas, temporadas, videos } from '@/contenido';
import { rutaActividad, type Experiencia } from '@/contenido/experiencias';
import { rutaExpedicion } from '@/contenido/salidas';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { elegirCampana, formatearCuando, formatearRango, vigente } from '@/dominio/temporadas';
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

type PropsEntrada = {
  titulo: string;
  entrada: string;
  mensaje: string;
  foto: keyof typeof fotos;
  volver: { href: string; texto: string };
  t: Textos;
};

/** Lo primero que se ve: qué es, cómo preguntar y el video de David. */
export function Entrada({ titulo, entrada, mensaje, foto: idFoto, volver, t }: PropsEntrada) {
  const foto = fotos[idFoto];
  const g = t.galeria;
  const video = videos.find((v) => v.id === idFoto)!;
  return (
    <Estrato id="experiencias" ancla="actividad" className="actividad">
      <Orilla />
      <div className="contenedor actividad-rejilla">
        <div>
          <a className="enlace con-icono" href={volver.href}>
            <IconArrowLeft aria-hidden="true" />
            {volver.texto}
          </a>
          <Titulo como="h1" className="titulo titulo-actividad">
            {titulo}
          </Titulo>
          <p className="entrada">{entrada}</p>
          <a className="boton con-icono" href={enlaceWhatsApp(marca.telefono.valor, mensaje)}>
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

type Renglon = { Icono: ComponentType<{ 'aria-hidden': 'true' }>; texto: string; href?: string };
type PropsFicha = { datos: Renglon[]; pendientes: string[]; nombre: string; mensaje: string; t: Textos };

/** Los datos prácticos, lo que falta por confirmar y WhatsApp. */
export function Ficha({ datos, pendientes, nombre, mensaje, t }: PropsFicha) {
  return (
    <div className="ficha">
      <ul role="list">
        {datos.map(({ Icono, texto, href }) => (
          <li key={texto} className="dato">
            <Icono aria-hidden="true" />
            <p>{href ? <a href={href}>{texto}</a> : texto}</p>
          </li>
        ))}
      </ul>
      {pendientes.length > 0 && (
        <p>
          {t.comun.porConfirmar}: {pendientes.join(', ')}.
        </p>
      )}
      <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
    </div>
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
  const salida = salidas.find((s) => s.id === experiencia.salida && vigente(s.cuando, hoy));
  const fecha = salida
    ? {
        texto: t.actividad.salida.replace('{cuando}', formatearCuando(salida.cuando, idioma)),
        href: `/${idioma}${rutaExpedicion(salida.id)}`,
      }
    : {
        texto:
          campana.tipo === 'general'
            ? t.destinos.fechas
            : t.actividad.temporada.replace(
                '{rango}',
                formatearRango(campana.temporada.inicio, campana.temporada.fin, idioma),
              ),
      };
  const datos: Renglon[] = [
    { Icono: IconMapPin, texto: nombreLugar(experiencia, t) },
    ...(conEncuentro ? [{ Icono: IconAnchor, texto: t.actividad.encuentro }] : []),
    { Icono: IconCalendarEvent, ...fecha },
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
        <Ficha
          datos={datos}
          pendientes={pendientes}
          nombre={t.experiencias.lista[id].nombre}
          mensaje={t.experiencias.lista[id].mensaje}
          t={t}
        />
      </div>
    </Estrato>
  );
}

type Tarjeta = { href: string; foto: keyof typeof fotos; nombre: string; lugar: string };

export const tarjetaActividad = (e: Experiencia, t: Textos, idioma: Idioma): Tarjeta => ({
  href: `/${idioma}${rutaActividad(e.id)}`,
  foto: e.foto,
  nombre: t.experiencias.lista[e.id].nombre,
  lugar: nombreLugar(e, t),
});

type PropsOtras = { tarjetas: Tarjeta[]; ruta: string; t: Textos; idioma: Idioma };

/** De vuelta en la superficie: a dónde seguir y el pie. */
export function Otras({ tarjetas, ruta, t, idioma }: PropsOtras) {
  return (
    <Estrato id="contacto" ancla="otras" className="contacto">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.actividad.otras}</Titulo>
        <ul className="otras" role="list">
          {tarjetas.map(({ href, foto, nombre, lugar }) => {
            const { src, ancho, alto } = fotos[foto];
            return (
              <li key={href}>
                <a href={href}>
                  <Image src={src} width={ancho} height={alto} alt="" sizes="(min-width: 64rem) 23vw, 45vw" />
                  <span>{nombre}</span>
                </a>
                <p>{lugar}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <Pie t={t} idioma={idioma} ruta={ruta} ancla="#otras" />
    </Estrato>
  );
}
