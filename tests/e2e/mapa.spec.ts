import { expect, test, type Page } from '@playwright/test';
import { marca } from '@/contenido/marca';

const numero = marca.telefono.valor.slice(1);

const casos = {
  es: {
    leyenda: 'Elige un destino',
    nota: 'Mapa ilustrativo. No sirve para navegar.',
    preguntar: 'Pregunta por WhatsApp',
    ubicacion: 'Ver en Google Maps',
    pendiente: 'Destino por confirmar',
    fechas: 'Fechas por confirmar',
    fechasDe: {
      zihuatanejo: ['Ballenas: 15 de diciembre al 20 de marzo'],
      'bahia-magdalena': [
        'Ballena azul y ballena gris: febrero de 2027',
        'Corrida de la sardina: noviembre y diciembre de 2027',
      ],
      caribe: ['Buceo en cenotes: septiembre de 2027'],
    } as Record<string, string[]>,
    confirmado: (hacia: string) => `Hola David, vi tu página y me interesa ir ${hacia}. ¿Qué fechas hay?`,
    porConfirmar: (hacia: string) => `Hola David, vi tu página. ¿Tienes salidas ${hacia}?`,
    destinos: [
      ['zihuatanejo', 'Zihuatanejo', 'a Zihuatanejo'],
      ['bahia-magdalena', 'Bahía Magdalena', 'a Bahía Magdalena'],
      ['michoacan', 'Michoacán', 'a Michoacán'],
      ['caribe', 'Caribe mexicano', 'al Caribe mexicano'],
      ['cabo-pulmo', 'Cabo Pulmo', 'a Cabo Pulmo'],
    ],
  },
  en: {
    leyenda: 'Choose a destination',
    nota: 'Illustrated map. Not for navigation.',
    preguntar: 'Ask on WhatsApp',
    ubicacion: 'See on Google Maps',
    pendiente: 'Destination to be confirmed',
    fechas: 'Dates to be confirmed',
    fechasDe: {
      zihuatanejo: ['Whales: December 15 to March 20'],
      'bahia-magdalena': ['Blue and gray whales: February 2027', 'Sardine run: November and December 2027'],
      caribe: ['Cenote diving: September 2027'],
    } as Record<string, string[]>,
    confirmado: (hacia: string) =>
      `Hi David, I saw your website and I'm interested in going ${hacia}. What dates are available?`,
    porConfirmar: (hacia: string) => `Hi David, I saw your website. Do you run trips ${hacia}?`,
    destinos: [
      ['zihuatanejo', 'Zihuatanejo', 'to Zihuatanejo'],
      ['bahia-magdalena', 'Magdalena Bay', 'to Magdalena Bay'],
      ['michoacan', 'Michoacán', 'to Michoacán'],
      ['caribe', 'Mexican Caribbean', 'to the Mexican Caribbean'],
      ['cabo-pulmo', 'Cabo Pulmo', 'to Cabo Pulmo'],
    ],
  },
} as const;

const PENDIENTES = ['cabo-pulmo'];
const IDS = casos.es.destinos.map(([id]) => id);

const fichas = (page: Page) => page.locator('#destinos .rutas > li');
const nombre = (page: Page, id: string) => page.locator(`label[for="destino-${id}"]`);
const escritorio = (page: Page, ancho = 1280) => page.setViewportSize({ width: ancho, height: 800 });

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: las flechas recorren los destinos y cambian la ficha`, async ({ page }) => {
    await escritorio(page);
    await page.goto(`/${idioma}`);
    const grupo = page.getByRole('group', { name: caso.leyenda });
    await expect(grupo.getByRole('radio')).toHaveCount(5);
    await expect(grupo.getByRole('radio', { name: 'Zihuatanejo' })).toBeChecked();
    await expect(page.locator('#destinos').getByText(caso.nota)).toBeVisible();

    await grupo.getByRole('radio', { name: 'Zihuatanejo' }).focus();
    for (const [i, [, titulo]] of caso.destinos.entries()) {
      if (i > 0) await page.keyboard.press('ArrowRight');
      await expect(grupo.getByRole('radio', { name: titulo })).toBeFocused();
      await expect(grupo.getByRole('radio', { name: titulo })).toBeChecked();
      await expect(fichas(page).filter({ visible: true }).getByRole('heading')).toHaveText(titulo);
    }
  });

  test(`/${idioma}: cada ficha dice la temporada y abre WhatsApp con su mensaje`, async ({ page }) => {
    await escritorio(page);
    await page.goto(`/${idioma}`);
    for (const [id, titulo, hacia] of caso.destinos) {
      await nombre(page, id).click();
      const ficha = fichas(page).filter({ visible: true });
      await expect(ficha).toHaveCount(1);
      await expect(ficha.getByRole('heading')).toHaveText(titulo);

      const pendiente = PENDIENTES.includes(id);
      await expect(ficha.getByText(caso.pendiente)).toHaveCount(pendiente ? 1 : 0);
      const temporadas = caso.fechasDe[id] ?? [pendiente ? caso.pendiente : caso.fechas];
      for (const temporada of temporadas) await expect(ficha.getByText(temporada)).toBeVisible();
      // Un destino por confirmar no repite que sus fechas también lo están.
      if (pendiente) await expect(ficha.getByText(caso.fechas)).toHaveCount(0);

      const enlace = ficha.getByRole('link', { name: `${caso.preguntar}: ${titulo}`, exact: true });
      const url = new URL((await enlace.getAttribute('href')) ?? '');
      expect(url.origin + url.pathname).toBe(`https://wa.me/${numero}`);
      expect(url.searchParams.get('text')).toBe((pendiente ? caso.porConfirmar : caso.confirmado)(hacia));

      const mapas = ficha.getByRole('link', { name: caso.ubicacion });
      if (id === 'zihuatanejo') await expect(mapas).toHaveAttribute('href', marca.google.valor);
      else await expect(mapas).toHaveCount(0);

      // El lector de pantalla oye la ficha junto con el destino.
      await expect(
        page.locator('#destinos').getByRole('radio', { name: titulo }),
      ).toHaveAccessibleDescription(new RegExp(temporadas.join('.*')));
    }
  });
}

/** Lo que falla con un destino elegido: nombres encimados, fuera de la carta o que no se pueden pulsar. */
const estorbos = (page: Page) =>
  page.locator('#destinos .carta').evaluate((carta) => {
    const marco = carta.getBoundingClientRect();
    const nombres = [...carta.querySelectorAll<HTMLElement>('label')];
    const cajas = nombres.map((n) => n.getBoundingClientRect());
    return nombres.flatMap((n, i) => {
      const c = cajas[i]!;
      const fallas: string[] = [];
      // Redondeado: escalar y contraescalar deja 43.99997.
      if (Math.round(c.width) < 44 || Math.round(c.height) < 44) fallas.push(`mide ${c.width}×${c.height}`);
      if (c.left < marco.left || c.right > marco.right || c.top < marco.top || c.bottom > marco.bottom)
        fallas.push('se sale de la carta');
      const encima = document.elementFromPoint(c.x + c.width / 2, c.y + c.height / 2);
      if (!n.contains(encima)) fallas.push('tapado en su centro');
      cajas.forEach((o, j) => {
        if (j > i && c.left < o.right && o.left < c.right && c.top < o.bottom && o.top < c.bottom)
          fallas.push(`encimado con ${nombres[j]!.textContent}`);
      });
      return fallas.map((f) => `${n.textContent}: ${f}`);
    });
  });

for (const ancho of [1024, 1280, 1920]) {
  for (const idioma of ['es', 'en'] as const) {
    test(`/${idioma} a ${ancho} px: con cada destino elegido, los cinco se ven y se pulsan`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await escritorio(page, ancho);
      await page.goto(`/${idioma}`);
      for (const id of IDS) {
        await nombre(page, id).click();
        await page.locator('#destinos .carta').scrollIntoViewIfNeeded();
        await page
          .locator('#destinos .carta')
          .evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        expect(await estorbos(page), `con ${id}`).toEqual([]);
      }
    });
  }
}

test('elegir un destino acerca la carta y resalta su ruta', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await escritorio(page);
  await page.goto('/es');
  const zoom = page.locator('#destinos .carta-zoom');
  const transformar = () => zoom.evaluate((el) => getComputedStyle(el).transform);
  const grosor = (id: string) =>
    page.locator(`#ruta-${id}`).evaluate((el) => parseFloat(getComputedStyle(el).strokeWidth));

  const antes = await transformar();
  const fino = await grosor('caribe');
  await nombre(page, 'caribe').click();
  expect(await transformar()).not.toBe(antes);
  expect(await transformar()).toContain('matrix(1.14,');
  expect(await grosor('caribe')).toBeGreaterThan(fino);
});

test('en celular se ven las cinco fichas y la carta no recibe foco', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/es');
  await expect(fichas(page).filter({ visible: true })).toHaveCount(5);
  await expect(page.locator('#destinos').getByRole('radio')).toHaveCount(0);
  await expect(page.locator('#destinos .rotulo').filter({ visible: true })).toHaveText([
    'Zihuatanejo',
    'Bahía Magdalena',
    'Michoacán',
    'Caribe mexicano',
  ]);
  await page.locator('#galeria a').last().focus();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAccessibleName('Pregunta por WhatsApp: Zihuatanejo');

  // Lo que está por confirmar va al final y en menor tamaño.
  const letras = await fichas(page)
    .locator('h3')
    .evaluateAll((lista) => lista.map((h) => parseFloat(getComputedStyle(h).fontSize)));
  expect(Math.max(...letras.slice(4))).toBeLessThan(Math.min(...letras.slice(0, 4)));
});

test('en celular los nombres caben dentro de la carta', async ({ page }) => {
  for (const ancho of [320, 375, 768])
    for (const idioma of ['es', 'en']) {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto(`/${idioma}`);
      const fuera = await page.locator('#destinos .carta').evaluate((carta) => {
        const marco = carta.getBoundingClientRect();
        return [...carta.querySelectorAll('.rotulo')]
          .filter((r) => {
            const c = r.getBoundingClientRect();
            return c.left < marco.left || c.right > marco.right || c.bottom > marco.bottom;
          })
          .map((r) => r.textContent);
      });
      expect(fuera, `${idioma} ${ancho}`).toEqual([]);
    }
});

test.describe('mapa sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('elegir un destino cambia la ficha', async ({ page }) => {
    await escritorio(page);
    await page.goto('/es');
    await nombre(page, 'cabo-pulmo').click();
    await expect(fichas(page).filter({ visible: true }).getByRole('heading')).toHaveText('Cabo Pulmo');
  });
});

const movimiento = (page: Page) =>
  page.evaluate(() => ({
    rutas: [...document.querySelectorAll('#destinos .ruta')].map((r) => getComputedStyle(r).animationName),
    zoom: getComputedStyle(document.querySelector('#destinos .carta-zoom')!).transitionDuration,
  }));

test('las rutas se dibujan al entrar y la carta se acerca con transición', async ({ page }) => {
  await escritorio(page);
  await page.goto('/es');
  expect(await movimiento(page)).toEqual({
    rutas: ['trazar', 'trazar', 'trazar', 'aparecer'],
    zoom: '0.6s',
  });
  // Ya dentro de la pantalla quedan completas.
  await page
    .locator('#destinos .carta')
    .evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('#ruta-bahia-magdalena')).toHaveCSS('stroke-dashoffset', '0px');
});

test('con menos movimiento las rutas están completas y no hay transición', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await escritorio(page);
  await page.goto('/es');
  expect(await movimiento(page)).toEqual({ rutas: Array(4).fill('none'), zoom: '0s' });
  await expect(page.locator('#ruta-bahia-magdalena')).toHaveCSS('stroke-dasharray', 'none');
});

for (const ancho of [320, 768, 1024, 1280, 1920, 2560]) {
  test(`destinos no se desborda a ${ancho} px, ni con la letra al doble`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const letra of [null, 'html { font-size: 32px }'])
      for (const idioma of ['es', 'en']) {
        await page.goto(`/${idioma}`);
        if (letra) await page.addStyleTag({ content: letra });
        const fuera = await page.evaluate(() => {
          const ancho = document.documentElement.clientWidth;
          return [...document.querySelectorAll('#destinos :is(h2, h3, p, .rutas a)')]
            .filter((el) => el.getClientRects().length > 0)
            .filter((el) => {
              const c = el.getBoundingClientRect();
              return el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline'
                ? true
                : c.right > ancho + 1;
            })
            .map((el) => el.textContent);
        });
        expect(fuera, `${idioma} ${letra ?? 'normal'}`).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(ancho);
      }
  });
}
