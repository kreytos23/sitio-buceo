import type { CSSProperties } from 'react';
import { cursos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { Titulo } from '@/movimiento/Titulo';
import { Precio, Preguntar } from './Contratar';
import { Estrato } from './Estrato';

/** Cada curso cuelga de una línea cuyo largo es su profundidad. */
export function Cursos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  const { hasta, edad } = t.cursos;
  return (
    <Estrato id="cursos">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.cursos.titulo}</Titulo>
        <p className="entrada bajo-titulo">{t.cursos.texto}</p>
        <ul className="cursos" role="list">
          {cursos.map(({ id, metros, edad: anos, menores, precio, estado }) => {
            const { nombre, texto, mensaje } = t.cursos.lista[id];
            return (
              <li key={id} style={{ '--metros': metros } as CSSProperties}>
                <div className="curso-cuerpo">
                  <h3>{nombre}</h3>
                  <p>{texto}</p>
                  <p>
                    {`${edad.antes} ${anos} ${edad.despues}`}
                    {menores &&
                      ` ${t.cursos.menores.replace('{edad}', `${menores.edad}`).replace('{metros}', `${menores.metros}`)}`}
                  </p>
                  <Precio pesos={precio} estado={estado} t={t} idioma={idioma} />
                  <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
                </div>
                {/* Va después en el documento para que se lea bajo su curso; el CSS lo pone primero. */}
                <p className="curso-hondo">
                  <span>{hasta.antes}</span> {metros} {hasta.despues}
                </p>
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
