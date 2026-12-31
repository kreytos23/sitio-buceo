import { expect, test } from '@playwright/test';

const TEXTOS = {
  es: {
    titulo: 'Noticias del mar',
    todas: 'Ver todas las noticias',
    notas: [
      ['Abre la temporada de ballenas en Guerrero', '15 de diciembre de 2026', 'ballenas'],
      ['Delfines de cacería en Bahía Magdalena', '7 de diciembre de 2026', 'safari'],
      ['Llegan las primeras jorobadas a Zihuatanejo', '1 de diciembre de 2026', 'ballenas'],
    ],
    fuente: 'Fuente: ',
    pie: 'Ballena jorobada, Baja California Sur',
    otro: ['English', '/en/noticias'],
  },
  en: {
    titulo: 'News from the ocean',
    todas: 'See all the news',
    notas: [
      ['Whale season opens in Guerrero', 'December 15, 2026', 'ballenas'],
      ['Dolphins on the hunt in Magdalena Bay', 'December 7, 2026', 'safari'],
      ['The first humpbacks arrive in Zihuatanejo', 'December 1, 2026', 'ballenas'],
    ],
    fuente: 'Source: ',
    pie: 'Humpback whale, Baja California Sur',
    otro: ['Español', '/es/noticias'],
  },
} as const;
const FUENTES = ['sidof.segob.gob.mx', 'www.instagram.com', 'periodicocorreo.com.mx'];

for (const idioma of ['es', 'en'] as const) {
  const t = TEXTOS[idioma];

  test(`/${idioma}: la portada enseña tres notas con su fecha y cada una abre la suya`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const notas = page.locator('#noticias li');
    await expect(notas).toHaveCount(3);
    for (const [i, [titulo, fecha]] of t.notas.entries()) {
      await expect(notas.nth(i).getByRole('heading', { name: titulo })).toBeVisible();
      await expect(notas.nth(i).locator('time')).toHaveText(fecha);
    }
    // La foto no es de Guerrero: se dice.
    await expect(notas.first().locator('figcaption')).toHaveText(t.pie);
    await page.getByRole('link', { name: t.notas[2][0] }).click();
    await expect(page).toHaveURL(new RegExp(`/${idioma}/noticias#primeras-jorobadas$`));
    await expect(page.locator('#primeras-jorobadas')).toBeInViewport();
    await page.goto(`/${idioma}`);
    await page.getByRole('link', { name: t.todas }).click();
    await expect(page.getByRole('heading', { level: 1, name: t.titulo })).toBeVisible();
  });

  test(`/${idioma}/noticias: cada nota dice de dónde sale y lleva a su actividad`, async ({ page }) => {
    await page.goto(`/${idioma}/noticias`);
    const notas = page.locator('article');
    await expect(notas).toHaveCount(3);
    for (const [i, [titulo, , actividad]] of t.notas.entries()) {
      const nota = notas.nth(i);
      await expect(nota.getByRole('heading', { level: 2, name: titulo })).toBeVisible();
      const fuente = nota.getByRole('link', { name: t.fuente });
      expect(new URL((await fuente.getAttribute('href'))!).host).toBe(FUENTES[i]);
      await expect(nota.locator(`a[href="/${idioma}/actividades/${actividad}"]`)).toBeVisible();
    }
    await page.getByRole('link', { name: t.otro[0] }).first().click();
    await expect(page).toHaveURL(new RegExp(`${t.otro[1]}$`));
  });
}

for (const ancho of [320, 768, 1280]) {
  test(`la página de noticias no se desborda a ${ancho} px, ni con la letra al doble`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const idioma of ['es', 'en'])
      for (const letra of [16, 32]) {
        await page.goto(`/${idioma}/noticias`);
        await page.addStyleTag({ content: `html { font-size: ${letra}px }` });
        const fuera = await page.evaluate(() =>
          [...document.querySelectorAll('main :is(h1, h2, p, a, time, figcaption)')]
            .filter(
              (el) =>
                el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 ||
                (getComputedStyle(el).display !== 'inline' && el.scrollWidth > el.clientWidth + 1),
            )
            .map((el) => el.textContent),
        );
        expect(fuera, `${idioma} ${letra}`).toEqual([]);
      }
  });
}
