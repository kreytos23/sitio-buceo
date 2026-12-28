import {
  IconBinoculars,
  IconBrandGoogle,
  IconCertificate,
  IconFish,
  IconLifebuoy,
  IconMapPin,
  IconScubaMask,
  IconStarFilled,
} from '@tabler/icons-react';
import Image from 'next/image';
import { fotos, marca, resenas } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

const ICONOS = {
  principiantes: IconScubaMask,
  ballenas: IconBinoculars,
  'open-water': IconCertificate,
  sardina: IconFish,
  avanzados: IconLifebuoy,
} satisfies Record<keyof Textos['resenas']['temas'], unknown>;

export function Resenas({ t }: { t: Textos }) {
  // Una opinión inventada o de muestra no se enseña ni con etiqueta: o es real, o no está.
  const citas = resenas.estado === 'confirmado' ? resenas.lista : [];
  const { src, ancho, alto } = fotos.portada;
  return (
    <Estrato id="resenas" className="fondo">
      {/* La ballena de la portada, casi sin luz. Es ambiente: ya se describió arriba. */}
      <div className="penumbra" aria-hidden="true">
        <Image src={src} width={ancho} height={alto} alt="" sizes="(min-width: 56rem) 62vw, 100vw" />
      </div>
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.resenas.titulo}</Titulo>
        <p className="entrada">{t.resenas.texto}</p>
        <ul className="citas" role="list">
          {citas.map(({ autor, texto, idioma, enlace, tema, estrellas, lugar }) => {
            const Icono = ICONOS[tema];
            return (
              <li key={enlace}>
                <p
                  className="estrellas"
                  role="img"
                  aria-label={t.resenas.estrellas.replace('{n}', String(estrellas))}
                >
                  {Array.from({ length: estrellas }, (_, i) => (
                    <IconStarFilled key={i} aria-hidden="true" />
                  ))}
                </p>
                <div className="etiquetas">
                  <p className="tema">
                    <Icono aria-hidden="true" />
                    {t.resenas.temas[tema]}
                  </p>
                  {lugar && (
                    <p className="lugar con-icono">
                      <IconMapPin aria-hidden="true" />
                      {t.destinos.lista[lugar].nombre}
                    </p>
                  )}
                </div>
                <blockquote lang={idioma} cite={enlace}>
                  <p>{texto}</p>
                </blockquote>
                <a className="enlace" href={enlace}>
                  {autor}
                </a>
              </li>
            );
          })}
          {/* Va en la lista para ocupar el final de la segunda columna. */}
          <li className="todas">
            <a className="enlace con-icono" href={marca.google.valor}>
              <IconBrandGoogle aria-hidden="true" />
              {t.resenas.enlace}
            </a>
          </li>
        </ul>
      </div>
    </Estrato>
  );
}
