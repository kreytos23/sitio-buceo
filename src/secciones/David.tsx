import {
  IconBrandInstagram,
  IconBrandTiktok,
  IconCertificate,
  IconLicense,
  IconLungs,
  IconMapPin,
  IconScubaDiving,
  IconScubaMask,
  IconSpeedboat,
} from '@tabler/icons-react';
import Image from 'next/image';
import { david, marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

const ICONOS = {
  instructor: IconCertificate,
  apnea: IconLungs,
  turismo: IconLicense,
  ballenas: IconSpeedboat,
  snorkel: IconScubaMask,
  lugares: IconMapPin,
} satisfies Record<keyof Textos['david']['credenciales'], unknown>;

/** Su carta de presentación: la foto acompaña mientras se leen sus datos y su historia. */
export function David({ t }: { t: Textos }) {
  const { foto, padi, biografia, credenciales, historia } = david;
  const relleno = biografia.estado !== 'confirmado';
  // El relleno está en latín: se declara para que no se pronuncie como si fuera el idioma de la página.
  const lengua = relleno ? 'la' : undefined;
  return (
    <Estrato id="david">
      <div className="contenedor david">
        <div className="retrato">
          <Image
            src={foto.src}
            width={foto.ancho}
            height={foto.alto}
            alt={t.david.foto}
            sizes="(min-width: 64rem) 27rem, (min-width: 48rem) 36vw, 92vw"
          />
          <div className="redes">
            <a className="enlace con-icono" href={marca.instagram.valor}>
              <IconBrandInstagram aria-hidden="true" />
              Instagram
            </a>
            <a className="enlace con-icono" href={marca.tiktok.valor}>
              <IconBrandTiktok aria-hidden="true" />
              TikTok
            </a>
          </div>
        </div>
        <div>
          <Titulo className="titulo titulo-seccion">{t.david.titulo}</Titulo>
          <p className="entrada bajo-titulo" lang={lengua}>
            {t.david.presentacion}
          </p>
          <ul className="credenciales" role="list">
            {credenciales.map(({ id, estado }) => {
              const Icono = ICONOS[id];
              const { titulo, texto } = t.david.credenciales[id];
              return (
                <li key={id}>
                  {id === 'instructor' && padi.valor ? (
                    <Image
                      src={padi.valor.src}
                      width={padi.valor.ancho}
                      height={padi.valor.alto}
                      alt="PADI"
                    />
                  ) : (
                    <Icono aria-hidden="true" stroke={1.25} />
                  )}
                  <div>
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                    {estado !== 'confirmado' && (id === 'instructor' || id === 'apnea') && (
                      <span className="etiqueta">{t.david.pendientes[id]}</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="historia">
            {/* El buzo baja por el cabo conforme se lee. */}
            <div className="descenso" aria-hidden="true">
              <div className="guia">
                <IconScubaDiving stroke={1.5} />
              </div>
            </div>
            <ol role="list">
              {historia.map(({ id }) => (
                <li key={id}>
                  <h3>{t.david.historia[id].titulo}</h3>
                  <p lang={lengua}>{t.david.historia[id].texto}</p>
                </li>
              ))}
            </ol>
          </div>
          {relleno && <p className="aviso-relleno">{t.david.relleno}</p>}
        </div>
      </div>
    </Estrato>
  );
}
