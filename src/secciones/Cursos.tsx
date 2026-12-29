import { IconArrowBarToDown, IconCake } from '@tabler/icons-react';
import type { CSSProperties } from 'react';
import { cursos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { Titulo } from '@/movimiento/Titulo';
import { Precio, Preguntar } from './Contratar';
import { Corte } from './Corte';
import { Estrato } from './Estrato';
import { ESTRATOS } from './estratos';

export function Cursos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const { hasta, edad } = t.cursos;
  return (
    <Estrato id="cursos">
      <div className="contenedor inmersion">
        <Titulo className="titulo titulo-seccion">{t.cursos.titulo}</Titulo>
        <p className="entrada bajo-titulo">{t.cursos.texto}</p>
        <Corte />
        <ul className="cursos" role="list">
          {cursos.map(({ id, metros, edad: anos, menores, precio, estado }) => {
            const { nombre, texto, mensaje } = t.cursos.lista[id];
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
                <div className="dato">
                  <IconCake aria-hidden="true" />
                  <p>
                    {`${edad.antes} ${anos} ${edad.despues}`}
                    {menores &&
                      ` ${t.cursos.menores.replace('{edad}', `${menores.edad}`).replace('{metros}', `${menores.metros}`)}`}
                  </p>
                </div>
                <Precio pesos={precio} estado={estado} t={t} idioma={idioma} />
                <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
              </li>
            );
          })}
        </ul>
        <p className="nota">
          {t.cursos.notaProfundidad}
          {cursos.some((c) => c.estado !== 'confirmado') && ` ${t.cursos.notaEjemplo}`}
        </p>
      </div>
    </Estrato>
  );
}
