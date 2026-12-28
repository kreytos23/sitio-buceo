import { marca, resenas } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

export function Resenas({ t }: { t: Textos }) {
  // Una opinión inventada o de muestra no se enseña ni con etiqueta: o es real, o no está.
  const citas = resenas.estado === 'confirmado' ? resenas.lista : [];
  return (
    <Estrato id="resenas" className="fondo">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.resenas.titulo}</Titulo>
        <p className="entrada">{t.resenas.texto}</p>
        {citas.length > 0 && (
          <ul className="citas" role="list">
            {citas.map(({ autor, texto, idioma, enlace }) => (
              <li key={enlace}>
                <blockquote lang={idioma} cite={enlace}>
                  <p>{texto}</p>
                </blockquote>
                <a className="enlace" href={enlace}>
                  {autor}
                </a>
              </li>
            ))}
          </ul>
        )}
        <a className="enlace" href={marca.google.valor}>
          {t.resenas.enlace}
        </a>
      </div>
    </Estrato>
  );
}
