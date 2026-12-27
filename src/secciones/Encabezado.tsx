import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { ESTRATOS } from './estratos';
import { SelectorIdioma } from './SelectorIdioma';

/** Mismo color con el que empieza la superficie: no se nota dónde acaba uno y empieza la otra. */
export function Encabezado({ t, idioma }: { t: Textos; idioma: Idioma }) {
  return (
    <header style={{ background: ESTRATOS[0].inicio, color: ESTRATOS[0].texto }}>
      <div className="contenedor barra">
        <p className="firma">{marca.persona}</p>
        <SelectorIdioma idioma={idioma} etiqueta={t.comun.otroIdioma} />
      </div>
    </header>
  );
}
