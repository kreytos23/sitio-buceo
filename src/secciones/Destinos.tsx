import { destinos, marca, temporadas } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearRango } from '@/dominio/temporadas';
import { Titulo } from '@/movimiento/Titulo';
import { Preguntar } from './Contratar';
import { Estrato } from './Estrato';
import { Mapa } from './Mapa';

export function Destinos({ t, idioma }: { t: Textos; idioma: Idioma }) {
  return (
    <Estrato id="destinos">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.destinos.titulo}</Titulo>
        <div className="atlas">
          <div>
            <Mapa t={t} />
            <p className="carta-nota">{t.destinos.nota}</p>
          </div>
          <ul className="rutas" role="list">
            {destinos.map(({ id, estado }) => {
              const { nombre, texto, hacia } = t.destinos.lista[id];
              const confirmado = estado === 'confirmado';
              const temporada = temporadas.find((x) => x.destino === id && x.estado === 'confirmado');
              const mensaje = confirmado ? t.destinos.mensaje : t.destinos.mensajePendiente;
              return (
                <li key={id} id={`ficha-${id}`} className={confirmado ? undefined : 'por-confirmar'}>
                  <h3>{nombre}</h3>
                  {!confirmado && <p className="etiqueta">{t.destinos.porConfirmar}</p>}
                  <p>{texto}</p>
                  {/* Un destino por confirmar ya lo dice su etiqueta: sus fechas no se anuncian aparte. */}
                  {confirmado && (
                    <p className="temporada-destino">
                      {temporada
                        ? t.destinos.ballenas.replace(
                            '{rango}',
                            formatearRango(temporada.inicio, temporada.fin, idioma),
                          )
                        : t.destinos.fechas}
                    </p>
                  )}
                  <div className="acciones">
                    <Preguntar nombre={nombre} mensaje={mensaje.replace('{hacia}', hacia)} t={t} />
                    {id === 'zihuatanejo' && (
                      <a className="enlace" href={marca.google.valor}>
                        {t.destinos.ubicacion}
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Estrato>
  );
}
