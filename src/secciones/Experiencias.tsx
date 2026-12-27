import Image from 'next/image';
import { experiencias, fotos } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { Estrato } from './Estrato';

type Id = keyof Textos['experiencias']['lista'];

export function Experiencias({ t }: { t: Textos }) {
  return (
    <Estrato id="experiencias" metros={5}>
      <div className="contenedor">
        <h2 className="titulo titulo-seccion">{t.experiencias.titulo}</h2>
        <ul className="salidas">
          {experiencias.map(({ id }) => {
            const { nombre, texto } = t.experiencias.lista[id as Id];
            const foto = fotos[id as Id];
            return (
              <li key={id}>
                <Image
                  src={foto.src}
                  width={foto.ancho}
                  height={foto.alto}
                  alt={t.fotos[id as Id]}
                  sizes="(min-width: 48rem) 45vw, 100vw"
                />
                <h3>{nombre}</h3>
                <p>{texto}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Estrato>
  );
}
