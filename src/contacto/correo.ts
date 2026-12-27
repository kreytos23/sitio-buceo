import 'server-only';
import { createHash } from 'node:crypto';
import { textos } from '@/contenido/textos';
import type { Datos } from '@/dominio/contacto';
import type { Interes } from './intereses';

/** El remitente de pruebas de Resend. Cambia al tener un dominio verificado. */
const REMITENTE = 'onboarding@resend.dev';

/**
 * Manda la solicitud a David. Al registrar nunca van campos, cuerpo ni respuesta: son datos
 * personales.
 */
export async function enviarCorreo(datos: Datos): Promise<boolean> {
  const clave = process.env.RESEND_API_KEY;
  // El destinatario sale solo del servidor: nada del formulario puede cambiarlo.
  const destino = process.env.CONTACTO_DESTINO;
  if (!clave || !destino) {
    console.error('contacto: falta configurar el envío');
    return false;
  }

  // En español porque lo lee David, venga de la versión que venga.
  const { experiencias, contacto } = textos.es;
  const interes = datos.interes as Interes;
  const elegido = interes === 'nose' ? contacto.nose : experiencias.lista[interes].nombre;
  const cuerpo = JSON.stringify({
    from: REMITENTE,
    to: [destino],
    reply_to: datos.correo,
    subject: `Mensaje desde la página: ${elegido}`,
    text: [
      `Nombre: ${datos.nombre}`,
      `Correo: ${datos.correo}`,
      `Teléfono: ${datos.telefono || 'sin teléfono'}`,
      `Le interesa: ${elegido}`,
      '',
      datos.mensaje,
    ].join('\n'),
  });

  try {
    const respuesta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${clave}`,
        'Content-Type': 'application/json',
        // El mismo contenido dos veces es un solo correo.
        'Idempotency-Key': createHash('sha256').update(cuerpo).digest('hex'),
      },
      body: cuerpo,
      signal: AbortSignal.timeout(8000),
    });
    if (!respuesta.ok) console.error(`contacto: Resend respondió ${respuesta.status}`);
    return respuesta.ok;
  } catch (error) {
    console.error(`contacto: no se pudo enviar ${error instanceof Error ? error.name : ''}`);
    return false;
  }
}
