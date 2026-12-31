import {
  IconBrandWhatsapp,
  IconCampfire,
  IconSchool,
  IconScubaDiving,
  IconSpeedboat,
} from '@tabler/icons-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { club, fotos, marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

const ICONOS = {
  expediciones: IconSpeedboat,
  cursos: IconSchool,
  convivencia: IconCampfire,
} satisfies Record<keyof Textos['club']['puntos'], unknown>;

/** Los buzos del grupo: lugar en el panel (en %), tamaño (en rem) y de dónde llega cada uno (en rem). */
const GRUPO = [
  [12, 38, 3.5, -9, 2],
  [26, 14, 4.5, -6, -5],
  [25, 56, 5.5, -7, 6],
  [42, 30, 7, 0, -7],
  [60, 8, 4, 7, -5],
  [62, 60, 5, 6, 6],
  [74, 34, 3.25, 9, 1],
] as const;

export function Club({ t }: { t: Textos }) {
  const foto = fotos.safari;
  return (
    <Estrato id="club">
      <div className="contenedor club">
        <div className="club-panel">
          <div>
            <Titulo className="titulo titulo-seccion">{t.club.titulo}</Titulo>
            <p className="entrada bajo-titulo">{t.club.texto}</p>
            <a className="boton con-icono" href={enlaceWhatsApp(marca.telefono.valor, t.club.mensaje)}>
              <IconBrandWhatsapp aria-hidden="true" />
              {t.club.unirse}
            </a>
            <p className="club-cursos">
              {t.club.sinCertificar}{' '}
              <a className="enlace" href="#cursos">
                {t.club.verCursos}
              </a>
            </p>
          </div>
          {/* Cada buzo llega por su lado y terminan juntos. */}
          <div className="grupo" aria-hidden="true">
            {GRUPO.map(([x, y, tamano, dx, dy]) => (
              <IconScubaDiving
                key={x}
                stroke={1.25}
                style={
                  {
                    left: `${x}%`,
                    top: `${y}%`,
                    '--tamano': `${tamano}rem`,
                    '--dx': `${dx}rem`,
                    '--dy': `${dy}rem`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
        <ul className="club-puntos" role="list">
          {club.puntos.map((id) => {
            const Icono = ICONOS[id];
            const { titulo, texto } = t.club.puntos[id];
            return (
              <li key={id}>
                {id === 'expediciones' && (
                  <Image
                    src={foto.src}
                    width={foto.ancho}
                    height={foto.alto}
                    alt={t.fotos.safari}
                    sizes="(min-width: 64rem) 22vw, (min-width: 40rem) 40vw, 92vw"
                  />
                )}
                <div>
                  <Icono aria-hidden="true" stroke={1.25} />
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            );
          })}
        </ul>
        {club.estado !== 'confirmado' && (
          <p>
            {t.comun.porConfirmar}: {t.club.pendientes}.
          </p>
        )}
      </div>
    </Estrato>
  );
}
