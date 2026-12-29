import { expect, test, type Page } from '@playwright/test';
import { textos } from '@/contenido/textos';

const PANTALLAS = [
  [320, 640],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
  [2560, 1000],
] as const;

/** Qué textos de la portada quedan detrás de una palmera, y cuánto le sobra a la más alta por arriba. */
const medir = (page: Page) =>
  page.locator('#superficie').evaluate((portada) => {
    // El texto se mide por renglón: la caja del título llega hasta el borde aunque su letra no.
    const rango = document.createRange();
    const textos = [...portada.querySelectorAll('h1, p, .boton, .pruebas a')].flatMap((el) => {
      rango.selectNodeContents(el);
      const cajas = el.matches('.boton') ? [el.getBoundingClientRect()] : [...rango.getClientRects()];
      return cajas.map((caja) => ({ caja, texto: el.textContent }));
    });
    const palmeras = [...portada.querySelectorAll('.palma use')]
      .map((trazo) => trazo.getBoundingClientRect())
      .filter((r) => r.width > 0);
    return {
      palmeras: palmeras.length,
      tapados: textos
        .filter(({ caja: c }) =>
          palmeras.some((r) => r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top),
        )
        .map(({ texto }) => texto),
      tope: Math.min(...palmeras.map((r) => r.top)) - portada.getBoundingClientRect().top,
    };
  });

// Sin campaña no hay aviso de temporada y el título es otro: la portada queda más baja y más ancha.
for (const idioma of ['es', 'en'] as const)
  for (const [width, height] of PANTALLAS)
    test(`/${idioma} a ${width} px: hay palmeras y ninguna tapa el texto ni se corta por arriba`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`/${idioma}`);
      const conCampana = await medir(page);
      await page.locator('#superficie').evaluate((portada, titulo) => {
        portada.querySelector('.temporada')!.remove();
        portada.querySelector('h1')!.textContent = titulo;
      }, textos[idioma].general.titulo);
      for (const { palmeras, tapados, tope } of [conCampana, await medir(page)]) {
        expect(palmeras).toBeGreaterThan(0);
        expect(tapados).toEqual([]);
        expect(tope).toBeGreaterThanOrEqual(0);
      }
    });

test('en un celular cabe aunque el sistema dibuje la letra más ancha', async ({ page }) => {
  await page.goto('/es');
  // Chrome en Linux ya dibuja los enlaces más anchos que en Windows. Se estiran hasta un mismo punto, en vez
  // de sumar un tanto fijo, para que la prueba pida lo mismo en los dos.
  await page.setViewportSize({ width: 430, height: 844 });
  await page.locator('#superficie').evaluate((portada) => {
    const enlaces = [...portada.querySelectorAll<HTMLElement>('.pruebas a')];
    const letras = enlaces.reduce((n, a) => n + a.textContent.length, 0);
    const falta = 338 - enlaces.at(-1)!.getBoundingClientRect().right;
    (portada as HTMLElement).style.letterSpacing = `${Math.max(0, falta / letras)}px`;
  });
  for (const width of [360, 375, 390, 412, 430]) {
    await page.setViewportSize({ width, height: 844 });
    expect((await medir(page)).tapados, `${width} px`).toEqual([]);
  }
});

test('con la letra al doble, las palmeras se apartan del texto', async ({ page }) => {
  await page.goto('/es');
  await page.addStyleTag({ content: 'html { font-size: 200% !important }' });
  for (const [width, height] of PANTALLAS) {
    await page.setViewportSize({ width, height });
    expect((await medir(page)).tapados, `${width} px`).toEqual([]);
  }
});

test('la playa es un dibujo: no la lee el lector de pantalla ni estorba al tocar', async ({ page }) => {
  await page.goto('/es');
  const playa = page.locator('#superficie .playa');
  await expect(playa).toHaveAttribute('aria-hidden', 'true');
  await expect(playa).toHaveCSS('pointer-events', 'none');
});

test('la ola pasa sobre la arena sin arrastrarla', async ({ page }) => {
  await page.goto('/es');
  // La arena está dos veces: en la portada y dentro de la ola que se mueve. Deben coincidir siempre.
  const desfases = await page.evaluate(async () => {
    const cajas = (padre: string) =>
      [...document.querySelectorAll(`${padre} .arena`)].map((a) => a.getBoundingClientRect());
    const ola = document.querySelector('.linea-agua')!;
    const inicio = ola.getBoundingClientRect().left;
    const medidas: number[] = [];
    for (let i = 0; i < 40; i++) {
      await new Promise(requestAnimationFrame);
      const quietas = cajas('.portada');
      cajas('.linea-agua').forEach((r, j) => {
        const q = quietas[j]!;
        medidas.push(Math.abs(r.left - q.left), Math.abs(r.width - q.width), Math.abs(r.bottom - q.bottom));
      });
    }
    return { medidas, avance: Math.abs(ola.getBoundingClientRect().left - inicio) };
  });
  expect(desfases.avance).toBeGreaterThan(1);
  expect(desfases.medidas.length).toBeGreaterThan(0);
  expect(Math.max(...desfases.medidas)).toBeLessThan(1);
});
