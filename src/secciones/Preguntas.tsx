import { preguntas } from '@/contenido';
import type { Pregunta } from '@/contenido/preguntas';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

/** `solo` deja las que tocan a una actividad; sin él van todas. */
export function Preguntas({ t, solo }: { t: Textos; solo?: Pregunta['id'][] }) {
  const pendientes: string[] = [];
  const respondidas = preguntas.flatMap((p) => {
    if (p.estado !== 'pendiente')
      return !solo || solo.includes(p.id) ? [{ ...t.preguntas.lista[p.id], id: p.id, fuente: p.fuente }] : [];
    pendientes.push(t.preguntas.pendientes[p.id]);
    return [];
  });

  return (
    <Estrato id="preguntas" className="preguntas">
      <div className="contenedor columna">
        <Titulo className="titulo titulo-seccion">{solo ? t.menu.preguntas : t.preguntas.titulo}</Titulo>
        <div className="dudas">
          {respondidas.map(({ id, pregunta, respuesta, fuente }) => (
            <details key={id}>
              <summary>{pregunta}</summary>
              <div className="respuesta">
                <p>{respuesta}</p>
                {fuente && (
                  <a className="enlace" href={fuente} aria-label={`${t.comun.fuente}: ${pregunta}`}>
                    {t.comun.fuente}
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.join(', ')}.
          </p>
        )}
      </div>
    </Estrato>
  );
}
