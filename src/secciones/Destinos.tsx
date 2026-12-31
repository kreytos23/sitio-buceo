import { IconCalendarEvent, IconMapPin } from '@tabler/icons-react';
import { destinos, marca, salidas, temporadas } from '@/contenido';
import { rutaExpedicion } from '@/contenido/salidas';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { elegirCampana, formatearCuando, formatearRango, vigente } from '@/dominio/temporadas';
import { Titulo } from '@/movimiento/Titulo';
import { Agenda } from './Agenda';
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
              const fechas: { texto: string; href?: string }[] = [
                ...(campana.tipo === 'general'
                  ? []
                  : [
                      {
                        texto: t.campanas[campana.temporada.id as keyof Textos['campanas']].ficha.replace(
                          '{rango}',
                          formatearRango(campana.temporada.inicio, campana.temporada.fin, idioma),
                        ),
                      },
                    ]),
                ...salidas
                  .filter(
                    (s) =>
                      s.destino.estado === 'confirmado' && s.destino.valor === id && vigente(s.cuando, hoy),
                  )
                  .map((s) => ({
                    texto: `${t.salidas.lista[s.id].nombre}: ${formatearCuando(s.cuando, idioma)}`,
                    href: s.expedicion && `/${idioma}${rutaExpedicion(s.id)}`,
                  })),
              ];
              if (fechas.length === 0) fechas.push({ texto: t.destinos.fechas });
              const mensaje = confirmado ? t.destinos.mensaje : t.destinos.mensajePendiente;
              return (
                <li key={id} id={`ficha-${id}`} className={confirmado ? undefined : 'por-confirmar'}>
                  <h3>{nombre}</h3>
                  {!confirmado && <p className="etiqueta">{t.destinos.porConfirmar}</p>}
                  <p>{texto}</p>
                  {/* Un destino por confirmar ya lo dice su etiqueta: sus fechas no se anuncian aparte. */}
                  {confirmado &&
                    fechas.map(({ texto: fecha, href }) => (
                      <div key={fecha} className="dato temporada-destino">
                        <IconCalendarEvent aria-hidden="true" />
                        <p>{href ? <a href={href}>{fecha}</a> : fecha}</p>
                      </div>
                    ))}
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
        <Agenda t={t} idioma={idioma} hoy={hoy} />
      </div>
    </Estrato>
  );
}
