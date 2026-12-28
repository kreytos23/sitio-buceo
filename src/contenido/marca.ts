import type { Estado } from '@/dominio/temporadas';
import type { Dato } from './dato';

/*
 * Sueltos además de en `marca`: los importan las pantallas de error, que corren en el navegador. En este
 * archivo no se usa `dato()`: una llamada no se puede descartar al compilar y arrastraría lo sin confirmar.
 */
export const persona = 'David Hernández';
export const telefono: Dato<string> = { valor: '+526241194020', estado: 'confirmado' };

/** Único lugar con nombre, teléfono y redes: el nombre del negocio puede cambiar. */
export const marca = {
  persona,
  negocio: { valor: 'Pacific Dive Trips', estado: 'pendiente' } as Dato<string>,
  telefono,
  /** Los textos describen su trabajo: David los lee y los aprueba antes del lanzamiento. */
  textosAprobados: { estado: 'pendiente' as Estado },
  /** Dirección pública de su ficha de Google: David la confirma antes de publicarla. */
  domicilio: { valor: 'Playa la Madera, 40894 Zihuatanejo, Guerrero', estado: 'pendiente' } as Dato<string>,
  /** El texto legal del aviso de privacidad: David lo revisa antes del lanzamiento. */
  privacidadRevisada: { estado: 'pendiente' as Estado },
  /**
   * El remitente de pruebas de Resend solo entrega al dueño de la cuenta. Se confirma al verificar un dominio,
   * cambiar `REMITENTE` en `contacto/correo.ts` y recibir un mensaje enviado desde el sitio.
   */
  correoVerificado: { estado: 'pendiente' as Estado },
  google: { valor: 'https://maps.app.goo.gl/4kTtViFAXHiBMf2d8', estado: 'confirmado' } as Dato<string>,
  tiktok: { valor: 'https://www.tiktok.com/@pacificdivetrips.com', estado: 'confirmado' } as Dato<string>,
  instagram: { valor: 'https://www.instagram.com/pacificdivetrips/', estado: 'confirmado' } as Dato<string>,
};
