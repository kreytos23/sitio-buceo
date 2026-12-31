import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { SelectorIdioma } from './SelectorIdioma';

type Props = { t: Textos; idioma: Idioma; ruta?: string; ancla?: string };

export function Pie({ t, idioma, ruta, ancla = '#contacto' }: Props) {
  return (
    <footer className="contenedor pie-sitio">
      <p className="firma">{marca.persona}</p>
      <ul role="list">
        {(
          [
            ['Instagram', marca.instagram.valor],
            ['TikTok', marca.tiktok.valor],
            ['Google', marca.google.valor],
            [t.privacidad.enlace, `/${idioma}/privacidad`],
          ] as const
        ).map(([nombre, href]) => (
          <li key={href}>
            <a className="enlace" href={href}>
              {nombre}
            </a>
          </li>
        ))}
        <li>
          <SelectorIdioma idioma={idioma} etiqueta={t.comun.otroIdioma} ruta={ruta} ancla={ancla} />
        </li>
      </ul>
    </footer>
  );
}
