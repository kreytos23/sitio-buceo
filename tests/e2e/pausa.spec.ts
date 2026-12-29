import { expect, test, type Page } from '@playwright/test';

const nombres = { es: 'Pausar movimiento', en: 'Pause motion' } as const;

/** Estado de las animaciones de CSS que no paran solas. */
const agua = (page: Page) =>
  page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => ['oleaje', 'contraoleaje', 'luz', 'mecer'].includes((a as CSSAnimation).animationName))
      .map((a) => `${(a as CSSAnimation).animationName} ${a.playState}`)
      // Cada palmera se mece por su cuenta: basta con ver cada nombre una vez.
      .filter((estado, i, todos) => todos.indexOf(estado) === i)
      .sort(),
  );
const NOMBRES = ['contraoleaje', 'luz', 'mecer', 'oleaje'];
const CORRIENDO = NOMBRES.map((nombre) => `${nombre} running`);
const QUIETA = NOMBRES.map((nombre) => `${nombre} paused`);

/** ¿Las partículas cambiaron en medio segundo? */
const particulasSeMueven = async (page: Page) => {
  const foto = () => page.locator('canvas').evaluate((c: HTMLCanvasElement) => c.toDataURL());
  const antes = await foto();
  await page.waitForTimeout(500);
  return antes !== (await foto());
};

const abrir = async (page: Page, idioma: 'es' | 'en') => {
  await page.goto(`/${idioma}`);
  const boton = page.getByRole('button', { name: nombres[idioma] });
  await boton.scrollIntoViewIfNeeded();
  return boton;
};

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: «${nombres[idioma]}» detiene el agua y las palmeras, se recuerda y la suelta`, async ({
    page,
  }) => {
    const boton = await abrir(page, idioma);
    await expect(boton).toHaveAttribute('aria-pressed', 'false');
    await expect.poll(() => agua(page)).toEqual(CORRIENDO);
    expect(await particulasSeMueven(page)).toBe(true);

    await boton.click();
    // El nombre no cambia: el estado lo dice `aria-pressed`.
    await expect(boton).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => agua(page)).toEqual(QUIETA);
    expect(await particulasSeMueven(page)).toBe(false);

    await page.reload();
    await boton.scrollIntoViewIfNeeded();
    await expect(boton).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => agua(page)).toEqual(QUIETA);
    expect(await particulasSeMueven(page)).toBe(false);

    await boton.click();
    await expect(boton).toHaveAttribute('aria-pressed', 'false');
    await expect.poll(() => agua(page)).toEqual(CORRIENDO);
    expect(await particulasSeMueven(page)).toBe(true);
  });
}

test('quietas, las partículas siguen a la vista aunque cambie el ancho', async ({ page }) => {
  const boton = await abrir(page, 'es');
  await boton.click();
  await page.setViewportSize({ width: 700, height: 800 });
  await expect
    .poll(() =>
      page.locator('canvas').evaluate((c: HTMLCanvasElement) =>
        c
          .getContext('2d')!
          .getImageData(0, 0, c.width, c.height)
          .data.some((v) => v > 0),
      ),
    )
    .toBe(true);
});

test('se llega con Tab, se pulsa con espacio y se ve el foco', async ({ page }) => {
  await page.goto('/es');
  const boton = page.getByRole('button', { name: nombres.es });
  // Sale al hidratar: antes de eso, Tab sigue de largo.
  await expect(boton).toBeVisible();
  // Después de lo que la portada ofrece hacer, nunca antes.
  await page.locator('#superficie').getByRole('link', { name: 'Reseñas en Google' }).focus();
  await page.keyboard.press('Tab');
  await expect(boton).toBeFocused();
  await expect(boton).not.toHaveCSS('outline-style', 'none');
  await page.keyboard.press('Space');
  await expect(boton).toHaveAttribute('aria-pressed', 'true');
});

for (const [width, height] of [
  [375, 812],
  [1280, 800],
] as const) {
  test(`va sobre la foto, sin tapar las acciones de la portada (${width} px)`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const boton = await abrir(page, 'es');
    const caja = (await boton.boundingBox())!;
    const agua = (await page.locator('.agua').boundingBox())!;
    const onda = (await page.locator('.linea-agua').boundingBox())!;
    expect(caja.height).toBeGreaterThanOrEqual(44);
    expect(caja.y).toBeGreaterThanOrEqual(onda.y + onda.height);
    expect(caja.y + caja.height).toBeLessThan(agua.y + agua.height);
    expect(caja.x + caja.width).toBeLessThanOrEqual(width);
  });
}

test('si el sistema pide menos movimiento, no hay nada que pausar ni botón', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  await expect(page.locator('.pausa')).toHaveCount(1);
  await expect(page.locator('.pausa')).toBeHidden();
  expect(await agua(page)).toEqual([]);
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('no se ofrece un botón que no haría nada', async ({ page }) => {
    await page.goto('/es');
    await expect(page.getByRole('button', { name: nombres.es })).toHaveCount(0);
  });
});
