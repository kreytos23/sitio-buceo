import {
  IconArrowBarToDown,
  IconCake,
  IconCamera,
  IconCertificate,
  IconClock,
  IconLifebuoy,
  IconScubaDivingTank,
  IconScubaMask,
  IconShirt,
  IconToolsKitchen2,
} from '@tabler/icons-react';
import type { CSSProperties, ReactNode } from 'react';
import { cursos, masCursos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Preguntar } from './Contratar';
import { Corte } from './Corte';
import { Estrato } from './Estrato';
import { ESTRATOS } from './estratos';

const GRUPOS = {
  avanzar: IconLifebuoy,
  'sin-tanque': IconScubaMask,
} satisfies Record<keyof Textos['cursos']['grupos'], unknown>;

const INCLUYE = [
  { id: 'certificacion', Icono: IconCertificate },
  { id: 'playera', Icono: IconShirt },
  { id: 'fotos', Icono: IconCamera },
  { id: 'comida', Icono: IconToolsKitchen2 },
  { id: 'equipo', Icono: IconScubaDivingTank },
] as const;

const Dato = ({ Icono, children }: { Icono: typeof IconClock; children: ReactNode }) => (
  <div className="dato">
    <Icono aria-hidden="true" />
    <p>{children}</p>
  </div>
);

export function Cursos({ t }: { t: Textos }) {
  const { hasta, edad, lista } = t.cursos;
  const desde = (anos: number) => `${edad.antes} ${anos} ${edad.despues}`;
  return (
    <Estrato id="cursos">
      <div className="contenedor inmersion">
        <Titulo className="titulo titulo-seccion">{t.cursos.titulo}</Titulo>
        <p className="entrada bajo-titulo">{t.cursos.texto}</p>
        <Corte />
        <ul className="cursos" role="list">
          {cursos.map(({ id, metros, edad: anos, menores }) => {
            const { nombre, texto, duracion, mensaje } = lista[id];
            return (
              <li key={id} style={{ '--hondo': ESTRATOS[metros].fin } as CSSProperties}>
                <h3>{nombre}</h3>
                <p>{texto}</p>
                <div className="dato hondura">
                  <IconArrowBarToDown aria-hidden="true" />
                  <p className="curso-hondo">
                    <span>{hasta.antes}</span> {metros} {hasta.despues}
                  </p>
                </div>
                <Dato Icono={IconClock}>{duracion}</Dato>
                <Dato Icono={IconCake}>
                  {desde(anos)}
                  {menores &&
                    ` ${t.cursos.menores.replace('{edad}', `${menores.edad}`).replace('{metros}', `${menores.metros}`)}`}
                </Dato>
                <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
              </li>
            );
          })}
        </ul>
        <p className="nota">{t.cursos.notaProfundidad}</p>
        <ul className="mas-cursos" role="list">
          {masCursos.map((grupo) => {
            const Icono = GRUPOS[grupo.id];
            return (
              <li key={grupo.id}>
                <Icono aria-hidden="true" stroke={1.25} />
                <h3>{t.cursos.grupos[grupo.id]}</h3>
                <ul role="list">
                  {grupo.cursos.map(({ id, edad: anos }) => {
                    const { nombre, texto, duracion, mensaje } = lista[id];
                    return (
                      <li key={id}>
                        <h4>{nombre}</h4>
                        <p>{texto}</p>
                        <Dato Icono={IconClock}>{duracion}</Dato>
                        <Dato Icono={IconCake}>{desde(anos)}</Dato>
                        <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="incluye">
          <h3>{t.cursos.incluyeTitulo}</h3>
          <ul role="list">
            {INCLUYE.map(({ id, Icono }) => (
              <li key={id}>
                <Icono aria-hidden="true" stroke={1.25} />
                <p>{t.cursos.incluye[id]}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Estrato>
  );
}
