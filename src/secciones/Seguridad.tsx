import { marca, seguridad } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

export function Seguridad({ t }: { t: Textos }) {
  const pendientes = seguridad.filter((s) => s.estado !== 'confirmado');
  return (
    <Estrato id="seguridad">
      <div className="contenedor lectura">
        <Titulo className="titulo titulo-seccion">{t.seguridad.titulo}</Titulo>
        <p className="grande">{t.seguridad.texto}</p>
        <ol className="pasos" role="list">
          {Object.entries(t.seguridad.pasos).map(([id, { titulo, texto }]) => (
            <li key={id}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.map(({ id }) => t.seguridad.pendientes[id]).join(', ')}.
          </p>
        )}
        <a className="enlace" href={marca.instagram.valor}>
          {t.seguridad.instagram}
        </a>
      </div>
    </Estrato>
  );
}
