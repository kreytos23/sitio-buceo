import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import * as contenido from '@/contenido';
import { rutaExpedicion } from '@/contenido/salidas';
import { textos } from '@/contenido/textos';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';
import { formatearCuando, vigente } from '@/dominio/temporadas';
import { Destinos } from '@/secciones/Destinos';

const { destinos, salidas } = contenido;

describe('cuándo es una salida', () => {
  it('se escribe con su día, o con el mes o los dos meses que dijo David', () => {
    expect(formatearCuando({ dia: '2027-07-18' }, 'es')).toBe('18 de julio de 2027');
    expect(formatearCuando({ meses: ['2027-02'] }, 'es')).toBe('febrero de 2027');
    expect(formatearCuando({ meses: ['2027-11', '2027-12'] }, 'es')).toBe('noviembre y diciembre de 2027');
    expect(formatearCuando({ dia: '2027-07-18' }, 'en')).toBe('July 18, 2027');
    expect(formatearCuando({ meses: ['2027-02'] }, 'en')).toBe('February 2027');
    expect(formatearCuando({ meses: ['2027-11', '2027-12'] }, 'en')).toBe('November and December 2027');
  });

  it('se anuncia hasta su último día', () => {
    expect(vigente({ dia: '2027-07-18' }, '2027-07-18')).toBe(true);
    expect(vigente({ dia: '2027-07-18' }, '2027-07-19')).toBe(false);
    expect(vigente({ meses: ['2027-02'] }, '2027-02-28')).toBe(true);
    expect(vigente({ meses: ['2027-02'] }, '2027-03-01')).toBe(false);
    expect(vigente({ meses: ['2027-11', '2027-12'] }, '2027-12-31')).toBe(true);
    expect(vigente({ meses: ['2027-11', '2027-12'] }, '2028-01-01')).toBe(false);
  });
});

it('son las cuatro fechas de David, en orden, y dos tienen su página', () => {
  expect(salidas.map((s) => [s.id, formatearCuando(s.cuando, 'es'), Boolean(s.expedicion)])).toEqual([
    ['ballenas-baja', 'febrero de 2027', true],
    ['dia-de-la-buza', '18 de julio de 2027', false],
    ['cenotes', 'septiembre de 2027', false],
    ['sardine-run', 'noviembre y diciembre de 2027', true],
  ]);
  for (const s of salidas) expect(destinos.map((d) => d.id)).toContain(s.destino.valor);
  for (const idioma of ['es', 'en'] as const) {
    expect(Object.keys(textos[idioma].salidas.lista)).toEqual(salidas.map((s) => s.id));
    expect(Object.keys(textos[idioma].expedicion.lista)).toEqual(
      salidas.filter((s) => s.expedicion).map((s) => s.id),
    );
  }
});

it('el candado espera el detalle de las expediciones y el lugar del Día de la Buza', () => {
  const errores = erroresDeLanzamiento(contenido, {});
  expect(errores.filter((e) => e.startsWith('salidas'))).toEqual([
    'salidas.ballenas-baja.expedicion.itinerario (pendiente)',
    'salidas.dia-de-la-buza.destino (pendiente)',
    'salidas.sardine-run.expedicion.itinerario (pendiente)',
  ]);
});

const seccion = (idioma: 'es' | 'en', hoy: string) =>
  renderToStaticMarkup(createElement(Destinos, { t: textos[idioma], idioma, hoy }));
const ficha = (html: string, id: string) => html.match(new RegExp(`<li id="ficha-${id}".*?</li>`, 's'))![0];

describe.each(['es', 'en'] as const)('/%s: destinos', (idioma) => {
  const t = textos[idioma];
  const linea = (id: 'ballenas-baja' | 'cenotes' | 'sardine-run' | 'dia-de-la-buza') =>
    `${t.salidas.lista[id].nombre}: ${formatearCuando(salidas.find((s) => s.id === id)!.cuando, idioma)}`;

  it('cada ficha dice sus fechas y lleva a su expedición', () => {
    const html = seccion(idioma, '2027-01-15');
    const bahia = ficha(html, 'bahia-magdalena');
    for (const id of ['ballenas-baja', 'sardine-run'] as const) {
      expect(bahia).toContain(linea(id));
      expect(bahia).toContain(`href="/${idioma}${rutaExpedicion(id)}"`);
    }
    expect(bahia).not.toContain(t.destinos.fechas);
    expect(ficha(html, 'caribe')).toContain(linea('cenotes'));
    expect(ficha(html, 'michoacan')).toContain(t.destinos.fechas);
    // Su lugar no está confirmado: la ficha de Zihuatanejo no lo da por hecho.
    expect(ficha(html, 'zihuatanejo')).not.toContain(t.salidas.lista['dia-de-la-buza'].nombre);
  });

  it('lo que ya pasó deja de anunciarse y, sin salidas, la agenda desaparece', () => {
    const marzo = seccion(idioma, '2027-03-01');
    expect(marzo).not.toContain(linea('ballenas-baja'));
    expect(marzo).toContain(linea('sardine-run'));
    expect(marzo).toContain(t.salidas.titulo);
    const despues = seccion(idioma, '2028-01-01');
    expect(despues).not.toContain(t.salidas.titulo);
    expect(ficha(despues, 'bahia-magdalena')).toContain(t.destinos.fechas);
  });
});
