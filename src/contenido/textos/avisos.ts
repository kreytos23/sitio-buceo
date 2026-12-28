import type { Idioma } from '@/dominio/idioma';

/**
 * Lo que dicen la 404 y la pantalla de error. Aparte porque la de error corre en el navegador: así no
 * arrastra todos los textos del sitio.
 */
export const avisos = {
  es: {
    volver: 'Volver a la portada',
    whatsapp: 'Escribir a David por WhatsApp',
    mensaje: 'Hola David, vi tu página y quiero hacerte una pregunta.',
    noExiste: { titulo: 'Esta página no existe', texto: 'Puede que el enlace haya cambiado.' },
    fallo: {
      titulo: 'Algo falló al cargar la página',
      texto: 'Inténtalo de nuevo. Si sigue igual, escríbele a David por WhatsApp.',
      reintentar: 'Intentar de nuevo',
    },
  },
  en: {
    volver: 'Back to the home page',
    whatsapp: 'Message David on WhatsApp',
    mensaje: 'Hi David, I saw your website and I have a question.',
    noExiste: { titulo: "This page doesn't exist", texto: 'The link may have changed.' },
    fallo: {
      titulo: 'Something went wrong while loading the page',
      texto: 'Try again. If it keeps happening, message David on WhatsApp.',
      reintentar: 'Try again',
    },
  },
} satisfies Record<Idioma, unknown>;
