import type { Estado } from '@/dominio/temporadas';
import { dato } from './dato';
import type { Foto } from './fotos';
import { marca } from './marca';
import type { Textos } from './textos';

type Credencial = {
  id: keyof Textos['david']['credenciales'];
  /** Lo que falta se nombra en `t.david.pendientes`. */
  estado: Estado;
};
type Etapa = { id: keyof Textos['david']['historia'] };

export const david = {
  /** Provisional: cuadro de un video suyo, sin el letrero que llevaba encima. */
  foto: {
    src: '/fotos/david.jpg',
    ancho: 708,
    alto: 885,
    autor: 'David Hernández',
    origen: marca.instagram.valor,
    estado: 'ejemplo',
  } as Foto,
  /** La presentación y la historia son relleno. Al cambiarlas en `textos`, se pasa a `confirmado`. */
  biografia: { estado: 'ejemplo' as Estado },
  /**
   * El logo oficial de PADI, que David tiene permiso de usar. Al llegar: se guarda en `public/fotos/` y aquí va
   * `{ src, ancho, alto }`. Mientras, su lugar lo ocupa un icono.
   */
  padi: dato<Pick<Foto, 'src' | 'ancho' | 'alto'> | null>(null, 'pendiente'),
  /** Lo que David pidió destacar (2026-12-30) y sus certificaciones vigentes (2026-12-31). */
  credenciales: [
    { id: 'instructor', estado: 'pendiente' },
    { id: 'apnea', estado: 'pendiente' },
    { id: 'turismo', estado: 'confirmado' },
    { id: 'ballenas', estado: 'confirmado' },
    { id: 'snorkel', estado: 'confirmado' },
    { id: 'lugares', estado: 'confirmado' },
  ] as Credencial[],
  historia: [{ id: 'inicios' }, { id: 'instructor' }, { id: 'hoy' }] as Etapa[],
};
