import { expect, test } from '@playwright/test';
import { marca } from '@/contenido/marca';

const casos = {
  es: {
    titulo: 'Ven a ver ballenas en Zihuatanejo',
    fechas: '15 de diciembre al 20 de marzo',
    boton: 'Reserva por WhatsApp',
    mensaje: 'tour de ballenas en Zihuatanejo',
    otro: ['English', '/en'],
  },
  en: {
    titulo: 'Come see whales in Zihuatanejo',
    fechas: 'December 15 to March 20',
    boton: 'Book on WhatsApp',
    mensaje: 'whale tour in Zihuatanejo',
    otro: ['Español', '/es'],
  },
} as const;

for (const [idioma, caso] of Object.entries(casos)) {
  test(`/${idioma} muestra la campaña y lleva a WhatsApp`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    await expect(page.getByRole('heading', { level: 1, name: caso.titulo })).toBeVisible();
    // Exacto: la ficha de Zihuatanejo repite las fechas dentro de «Ballenas: …».
    await expect(page.getByText(caso.fechas, { exact: true })).toBeVisible();
    const enlace = page.getByRole('link', { name: caso.boton }).first();
    const url = new URL((await enlace.getAttribute('href')) ?? '');
    expect(url.origin + url.pathname).toBe(`https://wa.me/${marca.telefono.valor.slice(1)}`);
    expect(url.searchParams.get('text')).toContain(caso.mensaje);
  });

  test(`/${idioma} enlaza a la otra versión`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const [nombre, ruta] = caso.otro;
    await page.getByRole('banner').getByRole('link', { name: nombre }).click();
    await expect(page).toHaveURL(ruta);
  });
}

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se lee todo', async ({ page }) => {
    await page.goto('/es');
    for (const nombre of [
      'Ven a ver ballenas en Zihuatanejo',
      'Elige tu experiencia en el mar',
      'Safari marino',
      '¿A dónde quieres ir?',
      // En escritorio solo está a la vista la ficha elegida.
      'Zihuatanejo',
    ]) {
      await expect(page.getByRole('heading', { name: nombre, exact: true })).toBeVisible();
    }
  });
});

test('los destinos sin confirmar lo dicen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/es');
  const pendientes = page.locator('#destinos li', { hasText: 'Destino por confirmar' });
  await expect(pendientes.getByRole('heading')).toHaveText(['Revillagigedo', 'Michoacán', 'Caribe mexicano']);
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
  // El de la portada: al final, la sección de contacto repite el enlace.
  const boton = page.locator('#superficie').getByRole('link', { name: 'Reserva por WhatsApp' });
  await expect(boton).toBeFocused();
  // El anillo se dibuja sobre el fondo de la sección: usa el color de su texto, que ya contrasta.
  const [anillo, texto] = await boton.evaluate((el) => [
    getComputedStyle(el).outlineColor,
    getComputedStyle(el.closest('section')!).color,
  ]);
  expect(anillo).toBe(texto);
});

test('cada foto carga y tiene texto alternativo', async ({ page }) => {
  await page.goto('/es');
  // La portada, las cinco actividades y las cinco de la galería.
  const fotos = page.locator('main img:not([alt=""])');
  await expect(fotos).toHaveCount(11);
  // La capa azul de la galería repite la foto: no se anuncia dos veces.
  await expect(page.locator('main img[alt=""][aria-hidden="true"]')).toHaveCount(5);
  for (const foto of await fotos.all()) {
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveAttribute('alt', /.{10,}/);
    await expect.poll(() => foto.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('la foto de portada dice dónde se tomó y lleva a su video', async ({ page }) => {
  await page.goto('/es');
  await expect(page.getByText('Ballena jorobada en Baja California Sur')).toBeVisible();
  await expect(page.getByRole('link', { name: /^Ver el video: Ballena jorobada/ })).toHaveAttribute(
    'href',
    /^https:\/\/www\.instagram\.com\/reel\/[\w-]+\/$/,
  );
});

test('cada actividad, menos los cursos, lleva al video de donde salió su foto', async ({ page }) => {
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
  for (const seccion of await page.locator('main section').all()) await seccion.scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  expect(mensajes).toEqual([]);
});

test('las listas sin viñetas siguen siendo listas para Safari', async ({ page }) => {
  await page.goto('/es');
  // Safari deja de anunciar como lista la que lleva `list-style: none`, salvo dentro de un <nav>.
  const sinPapel = () =>
    page.locator('ul, ol').evaluateAll((listas) =>
      listas
        .filter((l) => getComputedStyle(l).listStyleType === 'none' && !l.closest('nav'))
        .filter((l) => l.getAttribute('role') !== 'list')
        .map((l) => l.outerHTML.slice(0, 80)),
    );
  await expect.poll(() => page.locator('ul, ol').count()).toBeGreaterThan(5);
  expect(await sinPapel()).toEqual([]);
});
