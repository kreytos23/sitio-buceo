import { expect, test } from '@playwright/test';
import { marca } from '@/contenido/marca';

const casos = {
  es: {
    titulo: 'Las ballenas llegan a Zihuatanejo',
    fechas: '15 de diciembre al 20 de marzo',
    boton: 'Escríbele a David',
    mensaje: 'tour de ballenas en Zihuatanejo',
    otro: ['English', '/en'],
  },
  en: {
    titulo: 'Whale season comes to Zihuatanejo',
    fechas: 'December 15 to March 20',
    boton: 'Message David',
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
    'Las ballenas llegan a Zihuatanejo',
    'Cuatro maneras de entrar al mar',
    'Safari marino',
    'De Zihuatanejo a Baja California Sur',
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

for (const ancho of [375, 1280, 1920]) {
  test(`no se desborda a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    const sobra = await page.evaluate(() => {
      const raiz = document.documentElement;
      return raiz.scrollWidth - raiz.clientWidth;
    });
    expect(sobra).toBe(0);
  });
}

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

test('la consola queda limpia', async ({ page }) => {
  const mensajes: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && mensajes.push(m.text()));
  page.on('pageerror', (e) => mensajes.push(e.message));
  await page.goto('/es');
  await page.locator('#destinos').scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  expect(mensajes).toEqual([]);
});
