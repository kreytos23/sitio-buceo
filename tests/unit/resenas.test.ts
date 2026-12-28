import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { textos } from '@/contenido/textos';
import { Resenas } from '@/secciones/Resenas';

// Se sustituyen las reales para probar cada estado sin depender de cuáles estén publicadas.
const datos = vi.hoisted(() => ({
  estado: 'confirmado',
  lista: [
    {
      autor: 'Persona de prueba',
      texto: 'Texto de prueba',
      idioma: 'en',
      enlace: 'https://example.com/r',
      tema: 'ballenas',
      estrellas: 4,
      lugar: 'zihuatanejo' as string | undefined,
    },
  ],
}));
vi.mock('@/contenido/resenas', () => ({ resenas: datos }));

const pintar = () => renderToStaticMarkup(createElement(Resenas, { t: textos.es }));

it('cada reseña confirmada es una cita en su idioma, con su autor enlazado', () => {
  datos.estado = 'confirmado';
  const html = pintar();
  expect(html).toContain(
    '<blockquote lang="en" cite="https://example.com/r"><p>Texto de prueba</p></blockquote>',
  );
  expect(html).toContain('href="https://example.com/r">Persona de prueba</a>');
});

it('lleva las estrellas que dio esa persona, también para quien no las ve', () => {
  datos.estado = 'confirmado';
  const [, estrellas] = pintar().match(/role="img" aria-label="4 de 5 estrellas en Google">(.*?)<\/p>/)!;
  expect(estrellas!.match(/<svg/g)).toHaveLength(4);
});

it('dice el lugar solo si se sabe', () => {
  datos.estado = 'confirmado';
  expect(pintar()).toContain('Zihuatanejo');
  datos.lista[0]!.lugar = undefined;
  expect(pintar()).not.toContain('class="lugar');
});

it.each(['ejemplo', 'pendiente'])('una reseña con estado %s no se muestra', (estado) => {
  datos.estado = estado;
  expect(pintar()).not.toContain('Texto de prueba');
});
