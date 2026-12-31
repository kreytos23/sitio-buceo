import { IconMapPin } from '@tabler/icons-react';
import Image from 'next/image';
import { experiencias, fotos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { Titulo } from '@/movimiento/Titulo';
import { Precio, Preguntar } from './Contratar';
import { Estrato } from './Estrato';

/** Columnas de 12 que ocupa cada foto en escritorio, igual que `.salidas` en globals.css. */
const COLUMNAS = [7, 4, 4, 6, 5];
const medidas = (i: number) => {
  const columnas = COLUMNAS[i % COLUMNAS.length]!;
  // En celular las pares van corridas y son más angostas.
  const celular = i % 2 ? '76vw' : '92vw';
  return `(min-width: 98rem) ${Math.ceil(columnas * 7.65)}rem, (min-width: 48rem) ${Math.ceil(columnas * 7.7)}vw, ${celular}`;
};

export function Experiencias({ t, idioma }: { t: Textos; idioma: Idioma }) {
  return (
    <Estrato id="experiencias">
      <div className="contenedor">
        <Titulo className="titulo titulo-seccion">{t.experiencias.titulo}</Titulo>
        <ul className="salidas" role="list">
          {experiencias.map(({ id, foto: idFoto, lugar, precio }, i) => {
            const { nombre, texto, mensaje } = t.experiencias.lista[id];
            const foto = fotos[idFoto];
            return (
              <li key={id}>
                <Image
                  src={foto.src}
                  width={foto.ancho}
                  height={foto.alto}
                  alt={t.fotos[idFoto]}
                  sizes={medidas(i)}
                />
                <div>
                  <h3>{nombre}</h3>
                  <div className="dato">
                    <IconMapPin aria-hidden="true" />
                    <p>
                      {lugar.estado === 'confirmado'
                        ? t.experiencias.lugares[lugar.valor]
                        : t.experiencias.lugarPorConfirmar}
                    </p>
                  </div>
                  <p>{texto}</p>
                  {precio && <Precio pesos={precio.valor} estado={precio.estado} t={t} idioma={idioma} />}
                  <div className="acciones">
                    {id === 'cursos' ? (
                      <a className="enlace" href="#cursos">
                        {t.comun.verCursos}
                      </a>
                    ) : (
                      <a className="enlace" href={foto.origen} aria-label={`${t.comun.video}: ${nombre}`}>
                        {t.comun.video}
                      </a>
                    )}
                    <Preguntar nombre={nombre} mensaje={mensaje} t={t} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Estrato>
  );
}
