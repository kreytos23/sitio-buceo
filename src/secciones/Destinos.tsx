import { IconCalendarEvent, IconMapPin } from '@tabler/icons-react';
import { destinos, marca, temporadas } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { elegirCampana, formatearRango } from '@/dominio/temporadas';
import { Titulo } from '@/movimiento/Titulo';
import { Preguntar } from './Contratar';
import { Estrato } from './Estrato';
import { Mapa } from './Mapa';

/** `hoy` es AAAA-MM-DD: una temporada terminada ya no se anuncia. */
export function Destinos({ t, idioma, hoy }: { t: Textos; idioma: Idioma; hoy: string }) {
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
              const campana = elegirCampana(
                temporadas.filter((x) => x.destino === id),
                hoy,
              );
              const mensaje = confirmado ? t.destinos.mensaje : t.destinos.mensajePendiente;
              return (
                <li key={id} id={`ficha-${id}`} className={confirmado ? undefined : 'por-confirmar'}>
                  <h3>{nombre}</h3>
                  {!confirmado && <p className="etiqueta">{t.destinos.porConfirmar}</p>}
                  <p>{texto}</p>
                  {/* Un destino por confirmar ya lo dice su etiqueta: sus fechas no se anuncian aparte. */}
                  {confirmado && (
                    <div className="dato temporada-destino">
                      <IconCalendarEvent aria-hidden="true" />
                      <p>
                        {campana.tipo === 'general'
                          ? t.destinos.fechas
                          : t.campanas[campana.temporada.id as keyof Textos['campanas']].ficha.replace(
                              '{rango}',
                              formatearRango(campana.temporada.inicio, campana.temporada.fin, idioma),
                            )}
                      </p>
                    </div>
                  )}
                  <div className="acciones">
                    <Preguntar nombre={nombre} mensaje={mensaje.replace('{hacia}', hacia)} t={t} />
                    {id === 'zihuatanejo' && (
                      <a className="enlace con-icono" href={marca.google.valor}>
                        <IconMapPin aria-hidden="true" />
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
