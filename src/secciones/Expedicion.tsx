import { IconCalendarEvent, IconListCheck, IconMapPin } from '@tabler/icons-react';
import type { Salida } from '@/contenido/salidas';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearCuando, vigente } from '@/dominio/temporadas';
import { Titulo } from '@/movimiento/Titulo';
import { Ficha } from './Actividad';
import { Estrato } from './Estrato';

type Props = {
  salida: Salida;
  textos: Textos['expedicion']['lista'][keyof Textos['expedicion']['lista']];
  t: Textos;
  idioma: Idioma;
  hoy: string;
};

/** Lo que David ya confirmó. El itinerario es relleno hasta que llegue su PDF, y lo dice. */
export function DetallesExpedicion({ salida, textos, t, idioma, hoy }: Props) {
  const { nombre, lugar, mensaje } = t.salidas.lista[salida.id];
  const e = t.expedicion;
  return (
    <Estrato id="galeria" ancla="detalles">
      <div className="contenedor detalles">
        <div>
          <Titulo className="titulo titulo-seccion">{t.actividad.detalles}</Titulo>
          <p className="entrada">{textos.detalle}</p>
          <h3>{e.itinerario}</h3>
          {/* En latín: se declara para que no se pronuncie como el idioma de la página. */}
          <p lang="la">{e.relleno}</p>
          <p className="aviso-relleno">{e.ejemplo}</p>
        </div>
        <Ficha
          datos={[
            { Icono: IconMapPin, texto: lugar },
            {
              Icono: IconCalendarEvent,
              texto: vigente(salida.cuando, hoy)
                ? e.fecha.replace('{cuando}', formatearCuando(salida.cuando, idioma))
                : t.destinos.fechas,
            },
            { Icono: IconListCheck, texto: `${t.actividad.incluye} ${t.actividad.noIncluye}` },
          ]}
          pendientes={[e.pendientes]}
          nombre={nombre}
          mensaje={mensaje}
          t={t}
        />
      </div>
    </Estrato>
  );
}
