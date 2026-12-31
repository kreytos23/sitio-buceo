import { expect, test } from '@playwright/test';
import { marca } from '@/contenido/marca';

const PAGINAS = {
  es: [
    [
      'sin-certificacion',
      'Buceo sin certificación',
      'Buceo sin certificación en Zihuatanejo',
      'Zihuatanejo, Guerrero',
      5,
    ],
    ['cursos', 'Cursos de certificación', 'Cursos de buceo PADI en Zihuatanejo', 'Zihuatanejo, Guerrero', 5],
    [
      'ballenas',
      'Avistamiento de ballenas',
      'Avistamiento de ballenas en Zihuatanejo',
      'Zihuatanejo, Guerrero',
      3,
    ],
    [
      'safari',
      'Safari marino',
      'Safari marino en Bahía Magdalena',
      'Bahía Magdalena, Baja California Sur',
      4,
    ],
    ['apnea', 'Apnea (freediving)', 'Apnea (freediving) en Zihuatanejo', 'Zihuatanejo, Guerrero', 2],
  ],
  en: [
    [
      'sin-certificacion',
      'Discover Scuba Diving',
      'Discover Scuba Diving in Zihuatanejo',
      'Zihuatanejo, Guerrero',
      5,
    ],
    ['cursos', 'Certification courses', 'PADI scuba courses in Zihuatanejo', 'Zihuatanejo, Guerrero', 5],
    ['ballenas', 'Whale watching', 'Whale watching in Zihuatanejo', 'Zihuatanejo, Guerrero', 3],
    ['safari', 'Ocean safari', 'Ocean safari in Magdalena Bay', 'Magdalena Bay, Baja California Sur', 4],
    ['apnea', 'Freediving', 'Freediving in Zihuatanejo', 'Zihuatanejo, Guerrero', 2],
  ],
} as const;
const TEXTOS = {
  es: {
    mas: 'Más información',
    preguntar: 'Pregunta por WhatsApp',
    volver: 'Todas las actividades',
    otro: 'English',
  },
  en: { mas: 'More information', preguntar: 'Ask on WhatsApp', volver: 'All activities', otro: 'Español' },
};

for (const idioma of ['es', 'en'] as const) {
  const t = TEXTOS[idioma];

  for (const [id, nombre, titulo, lugar, preguntas] of PAGINAS[idioma]) {
    test(`/${idioma}: de la portada a la página de ${id}, con su lugar, su video y sus preguntas`, async ({
      page,
    }) => {
      await page.goto(`/${idioma}`);
      await page.getByRole('link', { name: `${t.mas}: ${nombre}`, exact: true }).click();
      await expect(page).toHaveURL(`/${idioma}/actividades/${id}`);
      await expect(page.locator('html')).toHaveAttribute('lang', idioma);
      await expect(page).toHaveTitle(`${titulo} | David Hernández`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
      await expect(page.locator('#detalles').getByText(lugar, { exact: true })).toBeVisible();
      await expect(page.locator('#actividad .marco img')).toBeVisible();
      await expect(page.locator('#preguntas details')).toHaveCount(preguntas);
      const boton = page.locator('#actividad').getByRole('link', { name: t.preguntar });
      const destino = (await boton.getAttribute('href'))!;
      expect(destino.split('?')[0]).toBe(`https://wa.me/${marca.telefono.valor.slice(1)}`);
      // Se pregunta por esta y no por otra: es el mismo mensaje que en la portada.
      const enDetalles = page.locator('#detalles').getByRole('link', { name: `${t.preguntar}: ${nombre}` });
      await expect(enDetalles).toHaveAttribute('href', destino);
      // Las otras cuatro, sin ella.
      const otras = PAGINAS[idioma].filter(([otra]) => otra !== id);
      await expect(page.locator('#otras .otras a')).toHaveText(otras.map(([, otra]) => otra));
    });
  }

  test(`/${idioma}: el idioma lleva a la misma actividad, desde arriba, el menú y el pie`, async ({
    page,
  }) => {
    const otro = idioma === 'es' ? 'en' : 'es';
    await page.goto(`/${idioma}/actividades/safari`);
    const destino = `/${otro}/actividades/safari`;
    await expect(page.getByRole('banner').getByRole('link', { name: t.otro })).toHaveAttribute(
      'href',
      destino,
    );
    await expect(page.locator('footer').getByRole('link', { name: t.otro })).toHaveAttribute(
      'href',
      `${destino}#otras`,
    );
    await page.locator('.profundimetro summary').click();
    await page.locator('.profundimetro').getByRole('link', { name: t.otro }).click();
    await expect(page).toHaveURL(destino);
  });

  test(`/${idioma}: se regresa a las actividades de la portada`, async ({ page }) => {
    await page.goto(`/${idioma}/actividades/apnea`);
    await page.getByRole('link', { name: t.volver }).click();
    await expect(page).toHaveURL(`/${idioma}#experiencias`);
    await expect(page.locator('#experiencias')).toBeInViewport();
  });
}

test('solo ballenas anuncia su temporada; el buceo sin certificación dice edad y profundidad', async ({
  page,
}) => {
  await page.goto('/es/actividades/ballenas');
  await expect(page.locator('#detalles')).toContainText('Temporada: 15 de diciembre al 20 de marzo');
  await page.goto('/es/actividades/sin-certificacion');
  const ficha = page.locator('#detalles .ficha');
  await expect(ficha).toContainText('Fechas por confirmar');
  await expect(ficha).toContainText('Desde los 10 años.');
  await expect(ficha).toContainText('Hasta 12 m');
});

test('la ficha dice de dónde se sale, qué incluye y solo lo que de verdad falta', async ({ page }) => {
  const ficha = page.locator('#detalles .ficha');
  const incluye =
    'Incluye equipo, lancha, entradas a parques naturales, fotos y videos, lunch y bebidas a bordo.';
  for (const [id, falta] of [
    ['sin-certificacion', null],
    ['cursos', null],
    ['ballenas', 'Por confirmar: duración.'],
    ['apnea', 'Por confirmar: duración.'],
  ] as const) {
    await page.goto(`/es/actividades/${id}`);
    await expect(ficha).toContainText('Punto de encuentro: muelle principal de Zihuatanejo');
    await expect(ficha).toContainText(incluye);
    if (falta) await expect(ficha).toContainText(falta);
    else await expect(ficha).not.toContainText('Por confirmar:');
  }
  await page.goto('/en/actividades/apnea');
  await expect(ficha).toContainText('Meeting point: Zihuatanejo main pier');
  await expect(ficha).toContainText('To be confirmed: duration.');
  await page.goto('/es/actividades/safari');
  await expect(ficha).not.toContainText('muelle');
  await expect(ficha).toContainText('Por confirmar: punto de encuentro, duración.');
  await page.goto('/es/actividades/sin-certificacion');
  await expect(ficha).toContainText('Un día');
  await expect(ficha).toContainText('Máximo 4 personas por grupo');
});

test('la página de cursos trae todos los cursos', async ({ page }) => {
  await page.goto('/es/actividades/cursos');
  await expect(page.locator('#cursos .cursos h3')).toHaveText([
    'Buceo sin certificación',
    'Open Water Diver',
    'Advanced Open Water',
  ]);
  await expect(page.locator('#cursos .mas-cursos h4')).toHaveText([
    'Rescue Diver',
    'Divemaster',
    'Skin Diver',
    'Guía de Snorkel',
  ]);
});

test('el profundímetro baja con la página y vuelve a la superficie', async ({ page }) => {
  await page.goto('/es/actividades/cursos');
  const metros = page.getByTestId('metros');
  await expect(metros).toHaveText('5 m');
  await page.locator('#cursos').evaluate((el) => {
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight / 2 + 40, behavior: 'instant' });
  });
  await expect(metros).toHaveText('25 m');
  await page.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }));
  await expect(metros).toHaveText('0 m');
});

test('el video de Instagram solo se pide al reproducirlo', async ({ page }) => {
  let pedidos = 0;
  await page.route('https://www.instagram.com/**', (ruta) => {
    pedidos++;
    return ruta.fulfill({ contentType: 'text/html', body: '<p>video</p>' });
  });
  await page.goto('/es/actividades/safari');
  await expect(page.locator('#actividad .privacidad')).toBeVisible();
  expect(pedidos).toBe(0);
  await page.getByRole('button', { name: /^Reproducir video/ }).click();
  await expect(page.locator('#actividad iframe')).toHaveAttribute('src', /\/reel\/DgqrDIWBz9i\/embed\/$/);
  await expect.poll(() => pedidos).toBeGreaterThan(0);
});

test('en computadora, el título, WhatsApp y reproducir caben en la primera pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/es/actividades/ballenas');
  for (const parte of [
    page.getByRole('heading', { level: 1 }),
    page.locator('#actividad .boton'),
    page.getByRole('button', { name: /^Reproducir video/ }),
  ])
    await expect(parte).toBeInViewport({ ratio: 1 });
});

test('una actividad que no existe es una 404', async ({ page }) => {
  for (const ruta of ['/es/actividades/pesca', '/en/actividades', '/es/actividades/ballenas/otra'])
    expect((await page.goto(ruta))!.status(), ruta).toBe(404);
});

for (const ancho of [320, 768, 1280]) {
  test(`ninguna página de actividad se desborda a ${ancho} px, ni con la letra al doble`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const idioma of ['es', 'en'] as const)
      for (const [id] of PAGINAS[idioma])
        for (const letra of [16, 32]) {
          await page.goto(`/${idioma}/actividades/${id}`);
          await page.addStyleTag({ content: `html { font-size: ${letra}px }` });
          const fuera = await page.evaluate(() =>
            [...document.querySelectorAll('main :is(h1, h2, h3, p, a, button, span)')]
              .filter(
                (el) => getComputedStyle(el).display !== 'inline' && !el.closest('.sr-only, [aria-hidden]'),
              )
              .filter(
                (el) =>
                  el.scrollWidth > el.clientWidth + 1 ||
                  el.getBoundingClientRect().right > document.documentElement.clientWidth + 1,
              )
              .map((el) => el.textContent),
          );
          expect(fuera, `${idioma} ${id} ${letra}`).toEqual([]);
        }
  });
}
