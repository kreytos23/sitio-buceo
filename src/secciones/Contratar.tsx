import { IconBrandWhatsapp } from '@tabler/icons-react';
import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { enlaceWhatsApp } from '@/dominio/whatsapp';

type PreguntarProps = { nombre: string; mensaje: string; t: Textos };

/** El nombre accesible dice por qué se pregunta: hay varios enlaces con el mismo texto visible. */
export function Preguntar({ nombre, mensaje, t }: PreguntarProps) {
  return (
    <a
      className="enlace con-icono preguntar"
      href={enlaceWhatsApp(marca.telefono.valor, mensaje)}
      aria-label={`${t.comun.preguntar}: ${nombre}`}
    >
      <IconBrandWhatsapp aria-hidden="true" />
      {t.comun.preguntar}
    </a>
  );
}
