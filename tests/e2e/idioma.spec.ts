import { expect, test } from '@playwright/test';

for (const [cabecera, destino] of [
  ['en-US,en;q=0.9', '/en'],
  ['es-MX', '/es'],
  ['fr-FR', '/es'],
] as const) {
  test(`"/" con ${cabecera} lleva a ${destino}`, async ({ request }) => {
    const respuesta = await request.get('/', { headers: { 'accept-language': cabecera }, maxRedirects: 0 });
    expect(respuesta.status()).toBe(307);
    expect(new URL(respuesta.headers().location ?? '', 'http://localhost').pathname).toBe(destino);
  });
}

for (const idioma of ['es', 'en']) {
  test(`/${idioma} declara su idioma y no se indexa`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    await expect(page.locator('html')).toHaveAttribute('lang', idioma);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });
}

test('"/" conserva los parámetros al redirigir', async ({ request }) => {
  const respuesta = await request.get('/?utm_source=tiktok', {
    headers: { 'accept-language': 'es-MX' },
    maxRedirects: 0,
  });
  expect(respuesta.status()).toBe(307);
  expect(respuesta.headers().location).toMatch(/\/es\?utm_source=tiktok$/);
});
