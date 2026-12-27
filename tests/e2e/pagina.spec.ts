import { expect, test } from '@playwright/test';
import { marca } from '@/contenido/marca';

const casos = {
  es: {
    titulo: 'Vamos a ver ballenas en Zihuatanejo',
    fechas: '15 de diciembre al 20 de marzo',
    boton: 'Escríbeme por WhatsApp',
    mensaje: 'tour de ballenas en Zihuatanejo',
    otro: ['English', '/en'],
  },
  en: {
    titulo: 'Come see whales in Zihuatanejo',
    fechas: 'December 15 to March 20',
    boton: 'Message me on WhatsApp',
    mensaje: 'whale tour in Zihuatanejo',
    otro: ['Español', '/es'],
  },
} as const;

for (const [idioma, caso] of Object.entries(casos)) {
  test(`/${idioma} muestra la campaña y lleva a WhatsApp`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    await expect(page.getByRole('heading', { level: 1, name: caso.titulo })).toBeVisible();
    await expect(page.getByText(caso.fechas)).toBeVisible();
    const enlace = page.getByRole('link', { name: caso.boton }).first();
    const url = new URL((await enlace.getAttribute('href')) ?? '');
    expect(url.origin + url.pathname).toBe(`https://wa.me/${marca.telefono.valor.slice(1)}`);
    expect(url.searchParams.get('text')).toContain(caso.mensaje);
  });

  test(`/${idioma} enlaza a la otra versión`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const [nombre, ruta] = caso.otro;
    await page.getByRole('link', { name: nombre }).click();
    await expect(page).toHaveURL(ruta);
  });
}

test('sin JavaScript se lee todo', async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexto.newPage();
  await page.goto('/es');
  for (const nombre of [
    'Vamos a ver ballenas en Zihuatanejo',
    'Lo que hacemos en el agua',
    'Safari marino',
    'A dónde vamos',
    'Cabo Pulmo',
  ]) {
    await expect(page.getByRole('heading', { name: nombre, exact: true })).toBeVisible();
  }
  await contexto.close();
});

test('los destinos sin confirmar lo dicen', async ({ page }) => {
  await page.goto('/es');
  const pendientes = page.locator('#destinos').getByText('Por confirmar');
  await expect(pendientes).toHaveCount(1);
  for (const nombre of ['Revillagigedo', 'Michoacán', 'Caribe mexicano'])
    await expect(pendientes).toContainText(nombre);
});

for (const ancho of [320, 375, 768, 1280, 1920, 2560]) {
  test(`no se desborda a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    const sobra = await page.evaluate(() => {
      const raiz = document.documentElement;
      return raiz.scrollWidth - raiz.clientWidth;
    });
    expect(sobra).toBe(0);
  });

  test(`la foto de portada llega hasta el fondo del agua a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    const falta = await page.evaluate(() => {
      const fondo = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().bottom;
      return fondo('.agua') - fondo('.foto-agua');
    });
    expect(falta).toBeLessThanOrEqual(0);
  });
}

for (const idioma of ['es', 'en']) {
  test(`con la letra al doble nada desborda en un celular (${idioma})`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`/${idioma}`);
    await page.addStyleTag({ content: 'html { font-size: 32px }' });
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(ancho).toBeLessThanOrEqual(375);
  });
}

test('«Ir al contenido» pasa del encabezado al botón de contacto, con foco visible', async ({ page }) => {
  await page.goto('/es');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Ir al contenido' })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const boton = page.getByRole('link', { name: 'Escríbeme por WhatsApp' });
  await expect(boton).toBeFocused();
  // El anillo se dibuja sobre el fondo de la sección: usa el color de su texto, que ya contrasta.
  const [anillo, texto] = await boton.evaluate((el) => [
    getComputedStyle(el).outlineColor,
    getComputedStyle(el.closest('section')!).color,
  ]);
  expect(anillo).toBe(texto);
});

test('el encabezado es el de la página', async ({ page }) => {
  await page.goto('/es');
  await expect(page.getByRole('banner').getByRole('link', { name: 'English' })).toBeVisible();
});

test('cada foto carga y tiene texto alternativo', async ({ page }) => {
  await page.goto('/es');
  const fotos = page.locator('main img');
  await expect(fotos).toHaveCount(5);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveAttribute('alt', /.{10,}/);
    await expect.poll(() => foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('cada experiencia lleva al video de donde salió su foto', async ({ page }) => {
  await page.goto('/es');
  const videos = page.locator('#experiencias').getByRole('link', { name: /^Ver el video: / });
  await expect(videos).toHaveCount(4);
  for (const video of await videos.all())
    await expect(video).toHaveAttribute('href', /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/$/);
});

test('la pestaña tiene ícono', async ({ page }) => {
  await page.goto('/es');
  const icono = await page.locator('link[rel="icon"]').getAttribute('href', { timeout: 2000 });
  expect((await page.request.get(icono!)).ok()).toBe(true);
});

test('la consola queda limpia', async ({ page }) => {
  const mensajes: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && mensajes.push(m.text()));
  page.on('pageerror', (e) => mensajes.push(e.message));
  await page.goto('/es');
  await page.locator('#destinos').scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  expect(mensajes).toEqual([]);
});
