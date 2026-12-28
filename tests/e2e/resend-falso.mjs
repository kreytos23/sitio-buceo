// Resend de mentira. Solo lo carga el servidor de pruebas (NODE_OPTIONS en playwright.config.ts):
// ninguna prueba sale a la API real.
import { appendFileSync, mkdirSync } from 'node:fs';
import { setTimeout as esperar } from 'node:timers/promises';

const carpeta = new URL('../../node_modules/.cache/', import.meta.url);
const real = globalThis.fetch;

globalThis.fetch = async (entrada, opciones) => {
  const url = new URL(entrada instanceof Request ? entrada.url : entrada);
  if (url.hostname !== 'api.resend.com') return real(entrada, opciones);

  const peticion = new Request(entrada, opciones);
  const cuerpo = await peticion.json();
  mkdirSync(carpeta, { recursive: true });
  appendFileSync(new URL('resend-falso.jsonl', carpeta), `${JSON.stringify(cuerpo)}\n`);

  // Palabras acordadas con las pruebas.
  if (cuerpo.text.includes('CON-DEMORA')) await esperar(1500);
  if (cuerpo.text.includes('FALLA-PROVEEDOR')) return new Response('{}', { status: 500 });
  return Response.json({ id: 'falso' });
};
