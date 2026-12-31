import { salidas } from '@/contenido';
import { rutaExpedicion } from '@/contenido/salidas';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearCuando, vigente } from '@/dominio/temporadas';
import { Preguntar } from './Contratar';

/** Las salidas con fecha, sin las que ya pasaron. En computadora el mapa solo enseña un destino a la vez. */
export function Agenda({ t, idioma, hoy }: { t: Textos; idioma: Idioma; hoy: string }) {
  const proximas = salidas.filter((s) => vigente(s.cuando, hoy));
  if (proximas.length === 0) return null;
  return (
    <div className="agenda">
      <h3>{t.salidas.titulo}</h3>
      <ul role="list">
        {proximas.map(({ id, cuando, destino, expedicion }) => {
          const { nombre, lugar, mensaje } = t.salidas.lista[id];
          return (
            <li key={id}>
              <p className="cuando">{formatearCuando(cuando, idioma)}</p>
              <div>
                <h4>{nombre}</h4>
                <p>{destino.estado === 'confirmado' ? lugar : t.experiencias.lugarPorConfirmar}</p>
              </div>
              {expedicion ? (
                <a
                  className="enlace"
                  href={`/${idioma}${rutaExpedicion(id)}`}
                  aria-label={`${t.comun.mas}: ${nombre}`}
                >
                  {t.comun.mas}
                </a>
              ) : (
                <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
