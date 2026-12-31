import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import * as contenido from '@/contenido';
import { textos } from '@/contenido/textos';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';
import { Cursos } from '@/secciones/Cursos';
import { Seguridad } from '@/secciones/Seguridad';

const { cursos, destinos, experiencias, masCursos, seguridad } = contenido;

it('ningún precio se escribe en el sitio: se cotiza por WhatsApp', () => {
  expect(JSON.stringify([textos, contenido])).not.toMatch(/\$\s?\d|\bMXN\b|"precio":\d/);
});

it('están los seis cursos de David, y todos dicen cuánto duran', () => {
  const certificaciones = [
    ...cursos.filter((c) => c.id !== 'bautizo'),
    ...masCursos.flatMap((g) => g.cursos),
  ];
  expect(certificaciones.map((c) => c.id)).toEqual([
    'open-water',
    'advanced',
    'rescue',
    'divemaster',
    'skin-diver',
    'guia-snorkel',
  ]);
  for (const idioma of ['es', 'en'] as const)
    for (const { id } of [...cursos, ...certificaciones])
      expect(textos[idioma].cursos.lista[id].duracion, `${idioma} ${id}`).toBeTruthy();
});

it('Revillagigedo ya no se ofrece; Cabo Pulmo es lo único por confirmar y va al final', () => {
  expect(destinos.map((d) => [d.id, d.estado])).toEqual([
    ['zihuatanejo', 'confirmado'],
    ['bahia-magdalena', 'confirmado'],
    ['michoacan', 'confirmado'],
    ['caribe', 'confirmado'],
    ['cabo-pulmo', 'pendiente'],
  ]);
  expect(JSON.stringify(textos)).not.toMatch(/revillagigedo/i);
});

it('el candado avisa de lo que David todavía no dice', () => {
  const errores = erroresDeLanzamiento(contenido, {});
  for (const falta of [
    'seguridad.instructor (pendiente)',
    'experiencias.safari.encuentro (pendiente)',
    'experiencias.ballenas.duracion (pendiente)',
    'david.credenciales.apnea (pendiente)',
  ])
    expect(errores).toContain(falta);
  expect(errores.filter((e) => e.startsWith('cursos') || e.startsWith('masCursos'))).toEqual([]);
});

describe.each([
  ['es', ['Máximo 4', 'máximo 6', 'botiquín y oxígeno', 'carta responsiva'], 'Playera'],
  ['en', ['at most 4', 'at most 6', 'first-aid kit and oxygen', 'liability waiver'], 'T-shirt'],
] as const)('en "%s"', (idioma, garantias, playera) => {
  const t = textos[idioma];

  it('seguridad dice grupos, botiquín, oxígeno y responsiva; solo falta el número de instructor', () => {
    const html = renderToStaticMarkup(createElement(Seguridad, { t }));
    for (const dato of garantias) expect(html).toContain(dato);
    expect(seguridad.filter((s) => s.estado === 'pendiente').map((s) => s.id)).toEqual(['instructor']);
  });

  it('la sección de cursos dice qué incluyen', () => {
    expect(renderToStaticMarkup(createElement(Cursos, { t }))).toContain(playera);
  });

  it('cada actividad dice qué incluye, y sus preguntas existen', () => {
    expect(t.actividad.incluye).toBeTruthy();
    for (const { id, preguntas } of experiencias)
      for (const p of preguntas) expect(Object.keys(t.preguntas.lista), id).toContain(p);
  });
});
