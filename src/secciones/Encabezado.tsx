import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { ESTRATOS, SECCIONES } from './estratos';
import { SelectorIdioma } from './SelectorIdioma';

/** Mismo color con el que empieza la superficie: no se nota dónde acaba uno y empieza la otra. */
export function Encabezado({ t, idioma, ruta }: { t: Textos; idioma: Idioma; ruta?: string }) {
  const { inicio, texto } = ESTRATOS[SECCIONES.superficie];
  return (
    <header style={{ background: inicio, color: texto }}>
      <div className="contenedor barra">
        <p className="firma">{marca.persona}</p>
        <SelectorIdioma idioma={idioma} etiqueta={t.comun.otroIdioma} ruta={ruta} />
      </div>
    </header>
  );
}
