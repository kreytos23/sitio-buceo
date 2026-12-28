import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { textos } from '@/contenido/textos';
import { Destinos } from '@/secciones/Destinos';

const ficha = (idioma: 'es' | 'en', hoy: string) => {
  const html = renderToStaticMarkup(createElement(Destinos, { t: textos[idioma], idioma, hoy }));
  return html.match(/<li id="ficha-zihuatanejo".*?<\/li>/s)![0];
};

it.each([
  ['es', 'Ballenas: 15 de diciembre al 20 de marzo', 'Fechas por confirmar'],
  ['en', 'Whales: December 15 to March 20', 'Dates to be confirmed'],
] as const)('/%s: la ficha anuncia la temporada hasta su último día', (idioma, temporada, fechas) => {
  for (const hoy of ['2026-12-01', '2027-01-15', '2027-03-20'])
    expect(ficha(idioma, hoy)).toContain(temporada);
  // Terminada, el rango sin año se leería como el de la próxima, que nadie ha confirmado.
  for (const hoy of ['2027-03-21', '2027-08-01']) {
    expect(ficha(idioma, hoy)).not.toContain(temporada);
    expect(ficha(idioma, hoy)).toContain(fechas);
  }
});
