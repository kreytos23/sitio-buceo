import { expect, test, type Page } from '@playwright/test';
import { globSync, readFileSync, statSync } from 'node:fs';
import { marca } from '@/contenido/marca';

const textos = {
  es: {
    noExiste: ['Esta página no existe', 'Puede que el enlace haya cambiado.'],
    fallo: [
      'Algo falló al cargar la página',
      'Inténtalo de nuevo. Si sigue igual, escríbele a David por WhatsApp.',
    ],
    reintentar: 'Intentar de nuevo',
    volver: 'Volver a la portada',
    whatsapp: 'Escribir a David por WhatsApp',
    portada: 'Ven a ver ballenas en Zihuatanejo',
  },
  en: {
    noExiste: ["This page doesn't exist", 'The link may have changed.'],
    fallo: [
      'Something went wrong while loading the page',
      'Try again. If it keeps happening, message David on WhatsApp.',
    ],
    reintentar: 'Try again',
    volver: 'Back to the home page',
    whatsapp: 'Message David on WhatsApp',
    portada: 'Come see whales in Zihuatanejo',
  },
} as const;

type Idioma = keyof typeof textos;

async function conSalidas(page: Page, idioma: Idioma) {
  const t = textos[idioma];
  await expect(page.getByRole('link', { name: t.volver })).toHaveAttribute('href', `/${idioma}`);
  const href = await page.getByRole('link', { name: t.whatsapp }).getAttribute('href');
  const url = new URL(href ?? '');
  expect(url.origin + url.pathname).toBe(`https://wa.me/${marca.telefono.valor.slice(1)}`);
  expect(url.searchParams.get('text')).toContain('David');
}

for (const [ruta, cabecera, idioma] of [
  ['/es/no-existe', 'en-US', 'es'],
  ['/es/privacidad/otra/mas', 'es-MX', 'es'],
  ['/en/nada', 'es-MX', 'en'],
  ['/no-existe', 'es-MX', 'es'],
  ['/no-existe', 'en-US', 'en'],
  ['/fr/cursos?utm_source=tiktok', 'fr-FR', 'es'],
  ['/english', 'en-GB', 'en'],
  ['/precios.html', 'en-US', 'en'],
] as const) {
  test.describe(`${ruta} con el navegador en ${cabecera}`, () => {
    // El idioma del contexto es el que Chromium pone en `Accept-Language`.
    test.use({ locale: cabecera });

    test(`da la 404 en «${idioma}»`, async ({ page }) => {
      const respuesta = await page.goto(ruta);
      expect(respuesta!.status()).toBe(404);
      // La dirección que se pidió no cambia.
      await expect(page).toHaveURL(ruta);
      const [titulo, texto] = textos[idioma].noExiste;
      await expect(page.locator('html')).toHaveAttribute('lang', idioma);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
      await expect(page.getByText(texto, { exact: true })).toBeVisible();
      await expect(page).toHaveTitle(`${titulo} | ${marca.persona}`);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute('content', /noindex/);
      await conSalidas(page, idioma);
    });
  });
}

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('la 404 llega escrita del servidor', async ({ page }) => {
    const respuesta = await page.goto('/es/no-existe');
    expect(respuesta!.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(textos.es.noExiste[0]);
    await conSalidas(page, 'es');
  });
});

test('lo que sí existe no pasa por la 404', async ({ request }) => {
  const publicos = globSync('public/**/*')
    .filter((ruta) => statSync(ruta).isFile())
    .map((ruta) => ruta.replaceAll('\\', '/').slice('public'.length));
  expect(publicos.length).toBeGreaterThan(5);
  for (const ruta of [...publicos, '/robots.txt', '/sitemap.xml', '/icon.svg', '/es', '/en/privacidad']) {
    const respuesta = await request.get(ruta, { maxRedirects: 0 });
    expect(respuesta.status(), ruta).toBe(200);
  }
});

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: si la página se rompe, lo dice, da salidas y deja reintentar`, async ({ page }) => {
    const t = textos[idioma];
    // Un fallo dentro de un efecto de React, mientras dure la marca.
    await page.addInitScript(() => {
      const Real = ResizeObserver;
      Object.assign(window, { romper: true });
      window.ResizeObserver = class extends Real {
        constructor(aviso: ResizeObserverCallback) {
          if ((window as unknown as { romper: boolean }).romper) throw new Error('fallo de prueba');
          super(aviso);
        }
      };
    });
    await page.goto(`/${idioma}`);
    const [titulo, texto] = t.fallo;
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
    await expect(page.getByText(texto, { exact: true })).toBeVisible();
    await conSalidas(page, idioma);
    await page.evaluate(() => Object.assign(window, { romper: false }));
    await page.getByRole('button', { name: t.reintentar }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.portada);
  });
}

test('las pantallas de error no llevan al navegador los datos por confirmar', () => {
  const archivos = globSync('.next/static/**/*.js');
  expect(archivos.length).toBeGreaterThan(0);
  const porConfirmar = [marca.domicilio.valor, marca.negocio.valor];
  expect(archivos.filter((a) => porConfirmar.some((d) => readFileSync(a, 'utf8').includes(d)))).toEqual([]);
});

test('la 404 lleva un solo título', async ({ request }) => {
  const html = await (await request.get('/es/no-hay-tal')).text();
  expect(html.match(/<title>[^<]*<\/title>/g)).toEqual([
    '<title>Esta página no existe | David Hernández</title>',
  ]);
});
