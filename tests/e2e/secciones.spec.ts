import { expect, test, type Locator } from '@playwright/test';
import { marca } from '@/contenido/marca';

const numero = marca.telefono.valor.slice(1);

/** El mensaje que de verdad se abriría en WhatsApp. */
async function mensajeDe(enlace: Locator) {
  const url = new URL((await enlace.getAttribute('href')) ?? '');
  expect(url.origin + url.pathname).toBe(`https://wa.me/${numero}`);
  return url.searchParams.get('text');
}

const experiencias = {
  es: [
    ['Safari marino', 'me interesa un safari marino', '$4,500 MXN'],
    ['Buceo', 'me interesa bucear en Zihuatanejo', '$1,800 MXN'],
    ['Apnea', 'me interesa la apnea', '$1,200 MXN'],
    ['Buceo nocturno', 'me interesa un buceo nocturno', '$2,200 MXN'],
  ],
  en: [
    ['Ocean safari', "I'm interested in an ocean safari", '$4,500 MXN'],
    ['Scuba diving', "I'd like to dive in Zihuatanejo", '$1,800 MXN'],
    ['Freediving', "I'm interested in freediving", '$1,200 MXN'],
    ['Night diving', "I'm interested in a night dive", '$2,200 MXN'],
  ],
} as const;

const marco = {
  es: {
    preguntar: 'Pregunta por WhatsApp',
    ejemplo: 'Precio de ejemplo',
    mensaje: (medio: string) => `Hola David, vi tu página y ${medio}. ¿Qué fechas y precios hay?`,
  },
  en: {
    preguntar: 'Ask on WhatsApp',
    ejemplo: 'Sample price',
    mensaje: (medio: string) =>
      `Hi David, I saw your website and ${medio}. What dates and prices do you have?`,
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: cada experiencia muestra su precio de ejemplo y abre WhatsApp con su mensaje`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const { preguntar, ejemplo, mensaje } = marco[idioma];
    for (const [nombre, medio, precio] of experiencias[idioma]) {
      const salida = page
        .locator('#experiencias li')
        .filter({ has: page.getByRole('heading', { name: nombre, exact: true }) });
      await expect(salida).toContainText(precio);
      await expect(salida).toContainText(ejemplo);
      const enlace = salida.getByRole('link', { name: `${preguntar}: ${nombre}`, exact: true });
      await expect(enlace).toHaveText(preguntar);
      expect(await mensajeDe(enlace)).toBe(mensaje(medio));
    }
  });
}

for (const [idioma, etiqueta, nombres, mensaje] of [
  [
    'es',
    'Profundidad y secciones',
    ['0 m Superficie', '5 m Experiencias', '12 m Destinos'],
    'quiero reservar',
  ],
  ['en', 'Depth and sections', ['0 m Surface', '5 m Experiences', '12 m Destinations'], 'would like to book'],
] as const) {
  test(`/${idioma}: el menú usa nombres cortos y termina con el idioma y WhatsApp`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const menu = page.getByRole('navigation', { name: etiqueta });
    await menu.locator('summary').click();
    const enlaces = menu.getByRole('link');
    await expect(enlaces.nth(0)).toHaveText(nombres[0]);
    await expect(enlaces.nth(1)).toHaveText(nombres[1]);
    await expect(enlaces.nth(2)).toHaveText(nombres[2]);
    await expect(enlaces.last()).toHaveText('WhatsApp');
    await expect(enlaces.nth((await enlaces.count()) - 2)).toHaveAttribute('hreflang', /es|en/);
    // Sin campaña a la vista: el mensaje es el general.
    expect(await mensajeDe(enlaces.last())).toContain(mensaje);
  });
}
