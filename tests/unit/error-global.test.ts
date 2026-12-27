import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import GlobalError from '@/app/global-error';

const parametros = vi.hoisted(() => ({ idioma: 'es' as string | undefined }));
vi.mock('next/navigation', () => ({ useParams: () => parametros }));

it.each([
  ['es', 'es', 'Algo falló al cargar la página', 'Intentar de nuevo'],
  ['en', 'en', 'Something went wrong while loading the page', 'Try again'],
  // Si no se sabe el idioma, el del sitio por omisión.
  [undefined, 'es', 'Algo falló al cargar la página', 'Intentar de nuevo'],
])('si falla hasta el armazón (%s), la página sigue en «%s»', (idioma, lang, titulo, boton) => {
  parametros.idioma = idioma;
  const html = renderToStaticMarkup(createElement(GlobalError, { retry: () => {} }));
  expect(html).toContain(`<html lang="${lang}"`);
  expect(html).toContain(`<title>${titulo} | David Hernández</title>`);
  expect(html).toContain(`>${titulo}</h1>`);
  expect(html).toContain(`>${boton}</button>`);
  expect(html).toContain('https://wa.me/');
});
