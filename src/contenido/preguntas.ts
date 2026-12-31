import type { Textos } from './textos';

/** Solo lo confirmado tiene respuesta escrita; lo pendiente, apenas el tema. */
export type Pregunta =
  | { id: keyof Textos['preguntas']['lista']; estado: 'confirmado'; fuente?: string }
  | { id: keyof Textos['preguntas']['pendientes']; estado: 'pendiente' };

export const preguntas: Pregunta[] = [
  { id: 'empezar', estado: 'confirmado', fuente: 'https://blog.padi.com/discover-scuba-diving-faqs/' },
  { id: 'nadar', estado: 'confirmado', fuente: 'https://www.padi.com/help/scuba-certification-faq' },
  {
    id: 'salud',
    estado: 'confirmado',
    fuente: 'https://uhms.org/resources/featured-resources/recreational-diving-medical-screening-system.html',
  },
  {
    id: 'avion',
    estado: 'confirmado',
    fuente:
      'https://dan.org/health-medicine/health-resource/health-safety-guidelines/guidelines-for-flying-after-diving/',
  },
  { id: 'ballenas', estado: 'confirmado' },
  { id: 'incluye', estado: 'confirmado' },
  { id: 'pago', estado: 'confirmado' },
  { id: 'seguro', estado: 'confirmado' },
  { id: 'llevar', estado: 'pendiente' },
  { id: 'clima', estado: 'pendiente' },
];
