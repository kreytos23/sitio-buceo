import { expect, test, type Page } from '@playwright/test';

/** Apunta dónde va la página en cada cuadro desde que se elige una sección en el profundímetro. */
async function elegir(page: Page, seccion: string) {
  await page.evaluate(() => {
    const paso: number[] = [];
    Object.assign(window, { paso });
    const apuntar = () => {
      paso.push(scrollY);
      requestAnimationFrame(apuntar);
    };
    apuntar();
  });
  await page.locator('.profundimetro summary').click();
  await page.locator(`.profundimetro a[href="#${seccion}"]`).click();
}

const recorrido = (page: Page) => page.evaluate(() => (window as unknown as { paso: number[] }).paso);

/** Los puntos entre la salida y la llegada: sin transición no hay ninguno. */
const intermedios = (paso: number[]) => new Set(paso.filter((y) => y !== paso[0] && y !== paso.at(-1))).size;

const arriba = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((s) => Math.abs(Math.round(s.getBoundingClientRect().top)));

async function enResenas(page: Page) {
  await page.goto('/es');
  await page.locator('#resenas').evaluate((s) => s.scrollIntoView());
  await expect(page.getByTestId('metros')).toHaveText('40 m');
}

test('elegir «Superficie» sube poco a poco hasta los 0 m', async ({ page }) => {
  await enResenas(page);
  await elegir(page, 'superficie');
  await expect(page).toHaveURL(/#superficie$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByTestId('metros')).toHaveText('0 m');
  const paso = await recorrido(page);
  expect(intermedios(paso)).toBeGreaterThan(5);
  // Siempre hacia arriba: nunca retrocede.
  expect(paso.every((y, i) => i === 0 || y <= paso[i - 1]! + 1)).toBe(true);
});

test('una sección más abajo se alcanza bajando y Tab sigue desde ahí', async ({ page }) => {
  await page.goto('/es');
  await expect(page.getByRole('button', { name: 'Pausar movimiento' })).toBeVisible();
  await elegir(page, 'cursos');
  await expect(page).toHaveURL(/#cursos$/);
  await expect.poll(() => arriba(page, 'cursos')).toBeLessThanOrEqual(1);
  expect(intermedios(await recorrido(page))).toBeGreaterThan(5);
  // La dirección cambia al salir; `:target`, hasta que llega.
  await expect(page.locator('#cursos:target')).toBeAttached();
  await page.keyboard.press('Tab');
  await expect(page.locator('#cursos a').first()).toBeFocused();
});

test('quien mueve la rueda a medio camino se queda con el control', async ({ page }) => {
  await enResenas(page);
  const salida = await page.evaluate(() => scrollY);
  await elegir(page, 'superficie');
  await page.waitForFunction((y) => scrollY < y - 300, salida);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(2500);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
});

test('con menos movimiento se llega directo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await enResenas(page);
  await elegir(page, 'superficie');
  await expect(page).toHaveURL(/#superficie$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  expect(intermedios(await recorrido(page))).toBe(0);
});

test('«Atrás» regresa a donde estabas y «Adelante» a la sección elegida', async ({ page }) => {
  await enResenas(page);
  const salida = await page.evaluate(() => scrollY);
  await elegir(page, 'cursos');
  await expect.poll(() => arriba(page, 'cursos')).toBeLessThanOrEqual(1);
  await expect(page).toHaveURL(/#cursos$/);
  await page.goBack();
  await expect(page).not.toHaveURL(/#/);
  await expect.poll(() => page.evaluate((y) => Math.abs(scrollY - y), salida)).toBeLessThanOrEqual(2);
  await page.goForward();
  await expect(page).toHaveURL(/#cursos$/);
  await expect.poll(() => arriba(page, 'cursos')).toBeLessThanOrEqual(1);
});
