import Image from 'next/image';
import type { CSSProperties } from 'react';
import { fotos, marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearRango, type Campana } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Estrato } from './Estrato';
import { ESTRATOS } from './estratos';
import { SelectorIdioma } from './SelectorIdioma';

type Props = { t: Textos; idioma: Idioma; campana: Campana };

export function Portada({ t, idioma, campana }: Props) {
  const temporada = campana.tipo === 'general' ? undefined : campana.temporada;
  const copia = (temporada && t.campanas[temporada.id as keyof Textos['campanas']]) ?? t.general;

  return (
    <Estrato id="superficie" metros={0} className="portada">
      <header className="contenedor barra">
        <p className="firma">{marca.persona}</p>
        <SelectorIdioma idioma={idioma} etiqueta={t.comun.otroIdioma} />
      </header>

      <div className="contenedor aire">
        {temporada && campana.tipo !== 'general' && (
          <p className="temporada">
            <strong>{t.portada[campana.tipo]}</strong>{' '}
            <span>{formatearRango(temporada.inicio, temporada.fin, idioma)}</span>
          </p>
        )}
        <h1 className="titulo titulo-portada">{copia.titulo}</h1>
        <p className="entrada">{copia.texto}</p>
        <a className="boton" href={enlaceWhatsApp(marca.telefono.valor, copia.mensaje)}>
          {t.comun.whatsapp}
        </a>
        <ul className="confianza">
          <li>{t.portada.credencial}</li>
          <li>
            <a className="enlace" href={marca.google.url}>
              {marca.google.calificacion} {t.portada.google}, {marca.google.opiniones} {t.portada.opiniones}
            </a>
          </li>
          <li>
            <a className="enlace" href={marca.tiktok.url}>
              {marca.tiktok.miles} {t.portada.tiktok}
            </a>
          </li>
        </ul>
      </div>
    </Estrato>
  );
}

/** La foto es el tramo de 0 a 5 m: la onda separa el aire del agua y abajo se funde con el estrato. */
export function LineaDeAgua({ t }: { t: Textos }) {
  const foto = fotos.portada;
  const variables = { '--aire': ESTRATOS[0].fin, '--hondo': ESTRATOS[5].inicio } as CSSProperties;

  return (
    <div className="agua" style={variables}>
      <svg className="linea-agua" viewBox="0 0 2400 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H2400V30C2250 52 2150 52 2000 30S1750 8 1600 30S1350 52 1200 30S950 8 800 30S550 52 400 30S150 8 0 30Z" />
      </svg>
      <Image
        src={foto.src}
        width={foto.ancho}
        height={foto.alto}
        alt={t.fotos.portada}
        sizes="100vw"
        preload
        className="foto-agua"
      />
    </div>
  );
}
