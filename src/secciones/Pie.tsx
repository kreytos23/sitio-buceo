import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { SelectorIdioma } from './SelectorIdioma';

export function Pie({ t, idioma }: { t: Textos; idioma: Idioma }) {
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
          <SelectorIdioma idioma={idioma} etiqueta={t.comun.otroIdioma} ancla="#contacto" />
        </li>
      </ul>
    </footer>
  );
}
