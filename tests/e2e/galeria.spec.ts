import { expect, test, type Page } from '@playwright/test';

const casos = {
  es: {
    menu: '12 m Videos',
    secciones: 'Profundidad y secciones',
    titulo: 'Así se ve bajo el agua',
    texto: 'A 12 metros casi todo se ve azul. Acerca una luz y el color regresa.',
    leyenda: 'Elige un lugar',
    lugares: ['Todos', 'Baja California Sur', 'Zihuatanejo'],
    carril: 'Videos de las salidas',
    abrir: 'Abrir en Instagram',
    reproducir: 'Reproducir video',
    cargando: 'Cargando el video…',
    lento: 'El video está tardando. Puedes verlo en Instagram.',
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
    menu: '12 m Videos',
    secciones: 'Depth and sections',
    titulo: 'This is what it looks like underwater',
    texto:
      'At 12 meters (40 feet) almost everything looks blue. Bring a light closer and the color comes back.',
    leyenda: 'Choose a place',
    lugares: ['All', 'Baja California Sur', 'Zihuatanejo'],
    carril: 'Videos from the trips',
    abrir: 'Open on Instagram',
    reproducir: 'Play video',
    cargando: 'Loading the video…',
    lento: 'The video is taking a while. You can watch it on Instagram.',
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

/** Ninguna prueba sale a Instagram: cada una intercepta lo que se le pediría. */
const pedidas: string[] = [];
test.beforeEach(async ({ context }) => {
  pedidas.length = 0;
  await context.route(/instagram\.com/, (ruta) => {
    pedidas.push(ruta.request().url());
    return ruta.fulfill({ contentType: 'text/html', body: '<title>reel simulado</title>' });
  });
});

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: la galería va a 12 m, con su pie y su enlace en cada foto`, async ({ page }) => {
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
    // Justo después de las actividades.
    await expect(menu.getByRole('link').nth(2)).toHaveText(caso.menu);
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

for (const [ancho, alto] of [
  [375, 812],
  [768, 1024],
  [1280, 720],
  [1920, 1080],
] as const) {
  test(`a ${ancho} px el carril llega al borde, asoma que sigue y la página no se desborda`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: ancho, height: alto });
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
    for (const ficha of await fichas(page).all())
      expect((await ficha.boundingBox())!.height).toBeLessThanOrEqual(alto);
  });
}

test('el carril se recorre con las flechas del teclado', async ({ page }) => {
  await page.goto('/es');
  const carril = page.getByRole('region', { name: 'Videos de las salidas' });
  await carril.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => carril.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: el video se pide solo al pulsar y ocupa el sitio de la foto`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    for (const ficha of await fichas(page).all()) await ficha.scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    expect(pedidas).toEqual([]);
    await expect(page.locator('iframe')).toHaveCount(0);

    const ficha = fichas(page).nth(1);
    const marco = ficha.locator('.marco');
    const antes = await ficha.boundingBox();
    const foto = await marco.boundingBox();
    await ficha.getByRole('button', { name: `${caso.reproducir}: ${caso.pies[1]}`, exact: true }).click();

    const video = ficha.locator('iframe');
    await expect(video).toHaveAttribute('src', `https://www.instagram.com/reel/${REELS[1]}/embed/`);
    await expect(video).toHaveAttribute('title', caso.pies[1]);
    await expect(video).toHaveAttribute('allow', 'autoplay; encrypted-media; fullscreen');
    await expect(video).toHaveAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    await expect(video).not.toHaveAttribute('loading', 'lazy');
    await expect(video).toBeFocused();
    await expect(ficha.getByRole('status')).toBeEmpty();
    await expect(ficha.getByRole('link', { name: `${caso.abrir}: ${caso.pies[1]}` })).toBeVisible();
    // Nada salta: mismo tamaño que la foto, y la ficha no cambia.
    const medida = (await video.boundingBox())!;
    expect(medida.width).toBeCloseTo(foto!.width, 0);
    expect(medida.height).toBeCloseTo(foto!.height, 0);
    const despues = (await ficha.boundingBox())!;
    expect(despues.height).toBeCloseTo(antes!.height, 0);
    expect(pedidas).toEqual([`https://www.instagram.com/reel/${REELS[1]}/embed/`]);
  });

  test(`/${idioma}: si Instagram no responde, a los 8 s se avisa`, async ({ page }) => {
    let soltar!: () => void;
    const colgada = new Promise<void>((listo) => (soltar = listo));
    await page.context().route(/instagram\.com/, async (ruta) => {
      await colgada;
      await ruta.fulfill({ contentType: 'text/html', body: '' });
    });
    await page.clock.install();
    await page.goto(`/${idioma}`);
    const ficha = fichas(page).first();
    const reproducir = ficha.getByRole('button', { name: caso.reproducir });
    await expect(reproducir).toBeVisible();
    // En pausa: si no, el reloj sigue solo y con la máquina ocupada los 8 s se cumplen antes de mirar.
    await page.clock.pauseAt(Date.now() + 60_000);
    await reproducir.click();
    const estado = ficha.getByRole('status');
    await expect(estado).toHaveText(caso.cargando);
    await page.clock.fastForward(7500);
    await expect(estado).toHaveText(caso.cargando);
    await page.clock.fastForward(600);
    await expect(estado).toHaveText(caso.lento);
    await expect(ficha.getByRole('link', { name: caso.abrir })).toBeVisible();
    // Si al final llega, el aviso se quita.
    soltar();
    await expect(estado).toBeEmpty();
  });
}

test('al filtrar fuera la foto que se reproduce, su video se detiene', async ({ page }) => {
  await page.goto('/es');
  const ficha = fichas(page).first();
  await ficha.getByRole('button', { name: 'Reproducir video' }).click();
  await expect(ficha.locator('iframe')).toHaveCount(1);
  await page.locator('label[for="lugar-zihuatanejo"]').click();
  await expect(page.locator('iframe')).toHaveCount(0);
});

/** Cuánto color se ve en cada foto y si la capa de color la cubre entera. */
const luces = (page: Page) =>
  page.locator('#galeria .linterna').evaluateAll((lista) =>
    lista.map((foto) => {
      const capa = foto.querySelector<HTMLElement>('.luz')!;
      const a = foto.getBoundingClientRect();
      const b = capa.getBoundingClientRect();
      return {
        opacidad: Number(getComputedStyle(capa).opacity),
        entera: Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1,
      };
    }),
  );
const TODO_COLOR = Array.from({ length: 5 }, () => ({ opacidad: 1, entera: true }));
const acercarCarril = (page: Page) =>
  page
    .locator('#galeria .carril')
    .evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

test.describe('con cursor', () => {
  test.beforeEach(({}, { project }) => test.skip(project.name !== 'escritorio', 'necesita cursor'));

  test('las flechas recorren el carril y se apagan en cada orilla', async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto('/es');
    const carril = page.getByRole('region', { name: 'Videos de las salidas' });
    const anterior = page.getByRole('button', { name: 'Videos anteriores' });
    const siguiente = page.getByRole('button', { name: 'Videos siguientes' });
    const corrido = () => carril.evaluate((el) => el.scrollLeft);
    await expect(anterior).toHaveAttribute('aria-disabled', 'true');
    await expect(siguiente).toHaveAttribute('aria-disabled', 'false');

    await siguiente.click();
    await expect.poll(corrido).toBeGreaterThan(100);
    await expect(anterior).toHaveAttribute('aria-disabled', 'false');
    await expect(async () => {
      // Apagada ya no se pulsa: Playwright esperaría a que se encendiera.
      if ((await siguiente.getAttribute('aria-disabled')) === 'false')
        await siguiente.click({ timeout: 500 });
      await expect(siguiente).toHaveAttribute('aria-disabled', 'true', { timeout: 1000 });
    }).toPass();
    // Entera a lo ancho: a lo alto depende de dónde quedó la página.
    const ultima = (await fichas(page).last().locator('.marco').boundingBox())!;
    expect(ultima.x).toBeGreaterThanOrEqual(0);
    expect(ultima.x + ultima.width).toBeLessThanOrEqual(1024);
  });

  test('sin nada que recorrer, las flechas no estorban', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/es');
    const siguiente = page.getByRole('button', { name: 'Videos siguientes' });
    await expect(siguiente).toBeVisible();
    await page.locator('label[for="lugar-zihuatanejo"]').click();
    await expect(siguiente).toBeHidden();
    await page.locator('label[for="lugar-todos"]').click();
    await expect(siguiente).toBeVisible();
  });

  test('el haz sigue al puntero y se apaga al salir', async ({ page }) => {
    await page.goto('/es');
    await acercarCarril(page);
    const foto = page.locator('#galeria .linterna').first();
    await expect(foto).toHaveAttribute('data-luz', 'haz');
    const haz = foto.locator('.luz');
    await expect(haz).toHaveCSS('opacity', '0');
    const marco = (await foto.boundingBox())!;
    for (const [x, y] of [
      [0.3, 0.4],
      [0.7, 0.6],
    ] as const) {
      const punto = { x: marco.x + marco.width * x, y: marco.y + marco.height * y };
      await page.mouse.move(punto.x, punto.y);
      await expect(haz).toHaveCSS('opacity', '1');
      await expect
        .poll(async () => {
          const c = (await haz.boundingBox())!;
          return Math.hypot(c.x + c.width / 2 - punto.x, c.y + c.height / 2 - punto.y);
        })
        .toBeLessThan(2);
      const caja = (await haz.boundingBox())!;
      expect(caja.width).toBeLessThan(marco.width);
      // La imagen de dentro se contrarresta: coincide con la de abajo.
      const imagen = (await haz.locator('img').boundingBox())!;
      expect(imagen.x).toBeCloseTo(marco.x, 0);
      expect(imagen.y).toBeCloseTo(marco.y, 0);
    }
    await page.mouse.move(5, 5);
    await expect(haz).toHaveCSS('opacity', '0');
  });

  test('con el foco en la ficha, toda la foto recupera su color', async ({ page }) => {
    await page.goto('/es');
    await acercarCarril(page);
    const foto = page.locator('#galeria .linterna').first();
    await expect(foto).toHaveAttribute('data-luz', 'haz');
    // Primero con el haz movido: el foco manda sobre donde quedó.
    await foto.hover();
    await page.mouse.move(5, 5);
    await fichas(page).first().getByRole('link').focus();
    await expect.poll(async () => (await luces(page))[0]).toEqual({ opacidad: 1, entera: true });
    const marco = (await foto.boundingBox())!;
    const imagen = (await foto.locator('.luz img').boundingBox())!;
    expect(imagen.x).toBeCloseTo(marco.x, 0);
    expect(imagen.y).toBeCloseTo(marco.y, 0);
    expect((await luces(page))[1]!.opacidad).toBe(0);
  });
});

test.describe('con el dedo', () => {
  test.use({ viewport: { width: 375, height: 800 } });
  test.beforeEach(({}, { project }) => test.skip(project.name !== 'movil', 'necesita pantalla táctil'));

  test('la foto centrada recupera el color y al tocar otra, también', async ({ page }) => {
    await page.goto('/es');
    await acercarCarril(page);
    const opacidades = async () => (await luces(page)).map((l) => l.opacidad);
    await expect(page.locator('#galeria .linterna').first()).toHaveAttribute('data-luz', 'toque');
    await expect.poll(async () => (await opacidades())[0]).toBe(1);
    expect((await opacidades())[1]).toBeLessThan(0.5);
    await fichas(page)
      .nth(1)
      .evaluate((li) => li.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' }));
    await expect.poll(async () => (await opacidades())[1]).toBe(1);
    expect((await opacidades())[0]).toBeLessThan(0.5);
    await page
      .locator('#galeria .linterna')
      .first()
      .tap({ position: { x: 10, y: 10 }, force: true });
    await expect.poll(async () => (await opacidades())[0]).toBe(1);
  });
});

test('con menos movimiento las fotos están a color', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  await acercarCarril(page);
  await page.locator('#galeria .linterna').first().hover();
  expect(await luces(page)).toEqual(TODO_COLOR);
});

test('cada imagen se descarga una sola vez', async ({ page }) => {
  const imagenes: string[] = [];
  page.on('request', (p) => p.url().includes('/_next/image') && imagenes.push(p.url()));
  await page.goto('/es');
  await acercarCarril(page);
  for (const ficha of await fichas(page).all()) await ficha.scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  const capas = await page
    .locator('#galeria .linterna')
    .evaluateAll((lista) =>
      lista.map((foto) => Array.from(foto.querySelectorAll('img'), (img) => img.currentSrc)),
    );
  expect(capas).toHaveLength(5);
  for (const [abajo, arriba, ...otras] of capas) {
    expect(abajo).toContain('/_next/image');
    expect(arriba).toBe(abajo);
    expect(otras).toEqual([]);
  }
  expect(imagenes).toEqual([...new Set(imagenes)]);
});

test.describe('galería sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se filtra igual y cada foto conserva su enlace, sin botón', async ({ page }) => {
    await page.goto('/es');
    await expect(page.locator('#galeria').getByRole('button')).toHaveCount(0);
    await expect(page.locator('#galeria').getByRole('link', { name: /^Abrir en Instagram/ })).toHaveCount(5);
    expect(await luces(page)).toEqual(TODO_COLOR);
    await page.locator('label[for="lugar-zihuatanejo"]').click();
    await expect(fichas(page).filter({ visible: true })).toHaveCount(2);
  });
});
