import { expect, test, type Page } from '@playwright/test';

const casos = {
  es: {
    menu: '30 m Galería',
    secciones: 'Profundidad y secciones',
    titulo: 'Así se ve bajo el agua',
    texto: 'A 30 metros casi todo se ve azul. Acerca una luz y el color regresa.',
    leyenda: 'Elige un lugar',
    lugares: ['Todos', 'Baja California Sur', 'Zihuatanejo'],
    carril: 'Videos de las salidas',
    abrir: 'Abrir en Instagram',
    aviso: 'Al reproducir un video, Instagram recibe datos de tu visita.',
    pies: [
      'Ballena jorobada, Baja California Sur',
      'Delfines de cacería, Bahía Magdalena',
      'Raya águila, Zihuatanejo',
      'Lobo marino, Bahía Magdalena',
      'Buceo nocturno, Zihuatanejo',
    ],
  },
  en: {
    menu: '30 m Gallery',
    secciones: 'Depth and sections',
    titulo: 'This is what it looks like underwater',
    texto:
      'At 30 meters (100 feet) almost everything looks blue. Bring a light closer and the color comes back.',
    leyenda: 'Choose a place',
    lugares: ['All', 'Baja California Sur', 'Zihuatanejo'],
    carril: 'Videos from the trips',
    abrir: 'Open on Instagram',
    aviso: 'When you play a video, Instagram receives data about your visit.',
    pies: [
      'Humpback whale, Baja California Sur',
      'Dolphins hunting, Magdalena Bay',
      'Eagle ray, Zihuatanejo',
      'Sea lion, Magdalena Bay',
      'Night dive, Zihuatanejo',
    ],
  },
} as const;

const REELS = ['DgbQlJiuDwB', 'DgqrDIWBz9i', 'Dhbj0Tyx7Oc', 'DgwbfnLxrR9', 'Dfd1NxlOQXD'];

const fichas = (page: Page) => page.locator('#galeria .carril li');
const piesVisibles = (page: Page) => page.locator('#galeria .pie').filter({ visible: true });

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: la galería va a 30 m, con su pie y su enlace en cada foto`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#galeria');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(caso.titulo);
    await expect(seccion.getByText(caso.texto, { exact: true })).toBeVisible();
    await expect(seccion.getByText(caso.aviso, { exact: true })).toBeVisible();
    await expect(page.getByRole('region', { name: caso.carril })).toHaveAttribute('tabindex', '0');
    await expect(piesVisibles(page)).toHaveText([...caso.pies]);
    for (const [i, pie] of caso.pies.entries())
      await expect(seccion.getByRole('link', { name: `${caso.abrir}: ${pie}`, exact: true })).toHaveAttribute(
        'href',
        `https://www.instagram.com/reel/${REELS[i]}/`,
      );

    const menu = page.getByRole('navigation', { name: caso.secciones });
    await menu.locator('summary').click();
    // Entre seguridad y reseñas.
    await expect(menu.getByRole('link').nth(5)).toHaveText(caso.menu);
  });

  test(`/${idioma}: el filtro por lugar deja 3 y 2 fotos y funciona con teclado`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const grupo = page.getByRole('group', { name: caso.leyenda });
    const [todos, baja, zihuatanejo] = caso.lugares.map((n) => grupo.getByRole('radio', { name: n }));
    await expect(todos!).toBeChecked();
    await todos!.focus();
    await page.keyboard.press('ArrowRight');
    await expect(baja!).toBeChecked();
    await expect(piesVisibles(page)).toHaveText([caso.pies[0], caso.pies[1], caso.pies[3]]);
    await page.keyboard.press('ArrowRight');
    await expect(zihuatanejo!).toBeChecked();
    await expect(piesVisibles(page)).toHaveText([caso.pies[2], caso.pies[4]]);
    await page.keyboard.press('ArrowRight');
    await expect(piesVisibles(page)).toHaveCount(5);
  });
}

for (const ancho of [375, 768, 1280, 1920]) {
  test(`a ${ancho} px el carril llega al borde, asoma que sigue y la página no se desborda`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    const carril = page.getByRole('region', { name: 'Videos de las salidas' });
    const medidas = await carril.evaluate((el) => {
      const caja = el.getBoundingClientRect();
      const fotos = [...el.querySelectorAll('.marco')].map((m) => m.getBoundingClientRect());
      return {
        borde: caja.right,
        sobra: el.scrollWidth - el.clientWidth,
        cortada: fotos.some((f) => f.left < caja.right && f.right > caja.right),
        altos: new Set(fotos.map((f) => Math.round(f.height))).size,
        bajos: new Set(fotos.map((f) => Math.round(f.bottom))).size,
        pagina: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    expect(medidas.borde).toBeCloseTo(await page.evaluate(() => document.documentElement.clientWidth), 0);
    expect(medidas.sobra).toBeGreaterThan(0);
    expect(medidas.cortada).toBe(true);
    expect(medidas.altos).toBeGreaterThan(2);
    // Alturas distintas, alineadas por abajo.
    expect(medidas.bajos).toBe(1);
    expect(medidas.pagina).toBe(0);
  });
}

test('el carril se recorre con las flechas del teclado', async ({ page }) => {
  await page.goto('/es');
  const carril = page.getByRole('region', { name: 'Videos de las salidas' });
  await carril.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => carril.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test.describe('galería sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se filtra igual', async ({ page }) => {
    await page.goto('/es');
    await page.locator('label[for="lugar-zihuatanejo"]').click();
    await expect(fichas(page).filter({ visible: true })).toHaveCount(2);
  });
});
