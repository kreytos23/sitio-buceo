import { IconArrowBarToDown, IconBrandInstagram, IconPool, IconStethoscope } from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { marca, seguridad } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';
import { ESTRATOS } from './estratos';

/** Cada paso baja un escalón: su fondo es el del agua a esa profundidad. */
const PASOS = [
  { id: 'salud', Icono: IconStethoscope, fondo: ESTRATOS[12].inicio },
  { id: 'practica', Icono: IconPool, fondo: ESTRATOS[18].inicio },
  { id: 'limite', Icono: IconArrowBarToDown, fondo: ESTRATOS[30].fin },
] as const;

export function Seguridad({ t }: { t: Textos }) {
  const pendientes = seguridad.filter((s) => s.estado !== 'confirmado');
  return (
    <Estrato id="seguridad">
      <div className="contenedor instructor">
        <div>
          <Titulo className="titulo titulo-seccion">{t.seguridad.titulo}</Titulo>
          <p className="grande">{t.seguridad.texto}</p>
          <a className="enlace con-icono" href={marca.instagram.valor}>
            <IconBrandInstagram aria-hidden="true" />
            {t.seguridad.instagram}
          </a>
        </div>
        <ol className="pasos" role="list">
          {PASOS.map(({ id, Icono, fondo }) => (
            <li key={id} style={{ '--paso': fondo } as CSSProperties}>
              <Icono aria-hidden="true" stroke={1.25} />
              <div>
                <h3>{t.seguridad.pasos[id].titulo}</h3>
                <p>{t.seguridad.pasos[id].texto}</p>
              </div>
            </li>
          ))}
        </ol>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.map(({ id }) => t.seguridad.pendientes[id]).join(', ')}.
          </p>
        )}
      </div>
    </Estrato>
  );
}
