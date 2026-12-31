import {
  IconArrowBarToDown,
  IconFirstAidKit,
  IconPool,
  IconShieldCheck,
  IconSignature,
  IconStethoscope,
  IconUsersGroup,
} from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { seguridad } from '@/contenido';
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

const GARANTIAS = {
  seguro: IconShieldCheck,
  auxilios: IconFirstAidKit,
  grupos: IconUsersGroup,
  responsiva: IconSignature,
} satisfies Record<keyof Textos['seguridad']['garantias'], unknown>;

export function Seguridad({ t }: { t: Textos }) {
  const pendientes = seguridad.filter((s) => s.estado === 'pendiente');
  return (
    <Estrato id="seguridad">
      <div className="contenedor instructor">
        <div>
          <Titulo className="titulo titulo-seccion">{t.seguridad.titulo}</Titulo>
          <p className="grande">{t.seguridad.texto}</p>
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
        <ul className="garantias" role="list">
          {seguridad.map((s) => {
            if (s.estado !== 'confirmado') return null;
            const Icono = GARANTIAS[s.id];
            const { titulo, texto } = t.seguridad.garantias[s.id];
            return (
              <li key={s.id}>
                <Icono aria-hidden="true" stroke={1.25} />
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            );
          })}
        </ul>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.map(({ id }) => t.seguridad.pendientes[id]).join(', ')}.
          </p>
        )}
      </div>
    </Estrato>
  );
}
