import { preguntas } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

export function Preguntas({ t }: { t: Textos }) {
  const pendientes: string[] = [];
  const respondidas = preguntas.flatMap((p) => {
    if (p.estado !== 'pendiente') return [{ ...t.preguntas.lista[p.id], id: p.id, fuente: p.fuente }];
    pendientes.push(t.preguntas.pendientes[p.id]);
    return [];
  });

  return (
    <Estrato id="preguntas" className="preguntas">
      <div className="contenedor columna">
        <Titulo className="titulo titulo-seccion">{t.preguntas.titulo}</Titulo>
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
