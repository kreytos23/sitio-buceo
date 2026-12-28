import { IconBrandWhatsapp, IconTag } from '@tabler/icons-react';
import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import type { Idioma } from '@/dominio/idioma';
import { formatearPrecio } from '@/dominio/precio';
import type { Estado } from '@/dominio/temporadas';
import { enlaceWhatsApp } from '@/dominio/whatsapp';

type PrecioProps = { pesos: number; estado: Estado; t: Textos; idioma: Idioma };

export function Precio({ pesos, estado, t, idioma }: PrecioProps) {
  if (estado === 'pendiente') return <div className="precio">{t.comun.porConfirmar}</div>;
  return (
    <div className="precio">
      <IconTag aria-hidden="true" />
      <span>{formatearPrecio(pesos, idioma)}</span>
      {estado === 'ejemplo' && <span className="etiqueta">{t.comun.precioEjemplo}</span>}
    </div>
  );
}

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
