import Image from 'next/image';
import { experiencias, fotos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

/** Columnas de 12 que ocupa cada foto en escritorio, igual que `.salidas` en globals.css. */
const COLUMNAS = [7, 4, 4, 6];
const medidas = (i: number) => {
  const columnas = COLUMNAS[i % COLUMNAS.length]!;
  // En celular las pares van corridas y son más angostas.
  const celular = i % 2 ? '76vw' : '92vw';
  return `(min-width: 87rem) ${Math.ceil(columnas * 6.8)}rem, (min-width: 48rem) ${Math.ceil(columnas * 7.7)}vw, ${celular}`;
};

export function Experiencias({ t }: { t: Textos }) {
  return (
    <Estrato id="experiencias">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.experiencias.titulo}</Titulo>
        <ul className="salidas">
          {experiencias.map(({ id }, i) => {
            const { nombre, texto } = t.experiencias.lista[id];
            const foto = fotos[id];
            return (
              <li key={id}>
                <Image
                  src={foto.src}
                  width={foto.ancho}
                  height={foto.alto}
                  alt={t.fotos[id]}
                  sizes={medidas(i)}
                />
                <h3>{nombre}</h3>
                <p>{texto}</p>
                <a className="enlace" href={foto.origen} aria-label={`${t.comun.video}: ${nombre}`}>
                  {t.comun.video}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Estrato>
  );
}
