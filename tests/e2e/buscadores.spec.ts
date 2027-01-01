import { expect, test } from '@playwright/test';

const idiomas = [
  ['es', 'es_MX', 'Ballena jorobada nadando bajo la superficie'],
  ['en', 'en_US', 'Humpback whale swimming below the surface'],
] as const;

for (const [idioma, region, alt] of idiomas) {
  for (const ruta of ['', '/privacidad', '/noticias', '/actividades/ballenas', '/expediciones/sardine-run']) {
    test(`/${idioma}${ruta} dice cuál es su dirección, sus idiomas y cómo se ve al compartirla`, async ({
      page,
      baseURL,
    }) => {
      await page.goto(`/${idioma}${ruta}`);
      const atributo = (selector: string, nombre = 'content') =>
        page.locator(selector).getAttribute(nombre, { timeout: 2000 });
      expect(await atributo('link[rel="canonical"]', 'href')).toBe(`${baseURL}/${idioma}${ruta}`);
      for (const [otro, destino] of [
        ['es', 'es'],
        ['en', 'en'],
        ['x-default', 'es'],
      ])
        expect(await atributo(`link[rel="alternate"][hreflang="${otro}"]`, 'href')).toBe(
          `${baseURL}/${destino}${ruta}`,
        );
      expect(await atributo('meta[property="og:url"]')).toBe(`${baseURL}/${idioma}${ruta}`);
      expect(await atributo('meta[property="og:locale"]')).toBe(region);
      expect(await atributo('meta[property="og:title"]')).toBe(await page.title());
      expect(await atributo('meta[property="og:image"]')).toBe(`${baseURL}/og.jpg`);
      expect(await atributo('meta[property="og:image:alt"]')).toBe(alt);
      expect(await atributo('meta[name="twitter:card"]')).toBe('summary_large_image');
      // Sin publicar, ninguna página se indexa, por más que diga cómo compartirse.
      expect(await atributo('meta[name="robots"]')).toBe('noindex, nofollow');
    });
  }
}

test('la imagen para compartir es horizontal, de 1200 × 630', async ({ page }) => {
  await page.goto('/es');
  const medidas = await page.evaluate(async () => {
    const imagen = new Image();
    imagen.src = '/og.jpg';
    await imagen.decode();
    return [imagen.naturalWidth, imagen.naturalHeight];
  });
  expect(medidas).toEqual([1200, 630]);
});

test('sin publicar, ni robots.txt ni el mapa del sitio anuncian páginas', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).not.toMatch(/sitemap/i);
  const mapa = await request.get('/sitemap.xml');
  expect(mapa.status()).toBe(200);
  expect(await mapa.text()).not.toContain('<loc>');
});
