import { destinos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

export function Destinos({ t }: { t: Textos }) {
  const confirmados = destinos.filter((d) => d.estado === 'confirmado');
  const pendientes = destinos.filter((d) => d.estado !== 'confirmado');
  return (
    <Estrato id="destinos">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.destinos.titulo}</Titulo>
        <ul className="rutas">
          {confirmados.map(({ id }) => (
            <li key={id}>
              <h3>{t.destinos.lista[id].nombre}</h3>
              <p>{t.destinos.lista[id].texto}</p>
            </li>
          ))}
        </ul>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.map(({ id }) => t.destinos.lista[id].nombre).join(', ')}.
          </p>
        )}
      </div>
    </Estrato>
  );
}
