import { destinos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

type Id = keyof Textos['destinos']['lista'];

export function Destinos({ t }: { t: Textos }) {
  const confirmados = destinos.filter((d) => d.estado === 'confirmado');
  const pendientes = destinos.filter((d) => d.estado !== 'confirmado');
  return (
    <Estrato id="destinos" metros={12}>
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.destinos.titulo}</Titulo>
        <ul className="rutas">
          {confirmados.map(({ id }) => (
            <li key={id}>
              <h3>{t.destinos.lista[id as Id].nombre}</h3>
              <p>{t.destinos.lista[id as Id].texto}</p>
            </li>
          ))}
        </ul>
        {pendientes.length > 0 && (
          <p className="pendientes">
            {t.comun.porConfirmar}: {pendientes.map(({ id }) => t.destinos.lista[id as Id].nombre).join(', ')}
            .
          </p>
        )}
      </div>
    </Estrato>
  );
}
