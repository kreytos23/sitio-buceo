import { expect, test, type Page } from '@playwright/test';

const centrar = (page: Page, id: string) =>
  page.locator(`#${id}`).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

const profundimetro = (page: Page) => page.getByRole('navigation', { name: 'Profundidad y secciones' });

test('el profundímetro marca la profundidad de cada sección', async ({ page }) => {
  await page.goto('/es');
  const lectura = page.getByTestId('metros');
  await expect(lectura).toHaveText('0 m');
  await centrar(page, 'experiencias');
  await expect(lectura).toHaveText('5 m');
  await centrar(page, 'destinos');
  await expect(lectura).toHaveText('12 m');
});

test('la foto es el tramo de 0 a 5 m: la lectura baja metro a metro', async ({ page }) => {
  await page.goto('/es');
  const lectura = page.getByTestId('metros');
  await page.locator('.agua').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(lectura).toHaveText(/^[23] m$/);

  const lecturas = await page.evaluate(async () => {
    const cuadro = () => new Promise(requestAnimationFrame);
    const metros = document.querySelector('[data-testid="metros"]')!;
    const fin = document.querySelector('#experiencias')!.getBoundingClientRect().top + scrollY;
    const vistas: string[] = [];
    for (let y = 0; y <= fin; y += 40) {
      scrollTo({ top: y, behavior: 'instant' });
      await cuadro();
      await cuadro();
      if (vistas.at(-1) !== metros.textContent) vistas.push(metros.textContent);
    }
    return vistas;
  });
  expect(lecturas).toEqual(['0 m', '1 m', '2 m', '3 m', '4 m', '5 m']);
});

test('al llegar marca 0 m aunque la pantalla sea muy alta', async ({ page }) => {
  await page.setViewportSize({ width: 1080, height: 1920 });
  await page.goto('/es');
  // La letra partida avisa que el JavaScript ya corrió: antes, el «0 m» es el del servidor.
  await expect(page.locator('h1 .letra').first()).toBeAttached();
  await page.mouse.wheel(0, 1);
  await expect(page.getByTestId('metros')).toHaveText('0 m');
});

test('la lectura llega al fondo aunque la página crezca después de cargar', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('h1 .letra').first()).toBeAttached();
  await page.addStyleTag({ content: 'html { font-size: 32px }' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 200) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
    }
  });
  await expect(page.getByTestId('metros')).toHaveText('12 m');
});

test('se abre con teclado, navega y señala la sección actual', async ({ page }) => {
  await page.goto('/es');
  const aparato = profundimetro(page);
  await aparato.locator('summary').focus();
  await page.keyboard.press('Enter');
  await aparato.getByRole('link', { name: /A dónde vamos/ }).click();
  await expect(page).toHaveURL('/es#destinos');
  await expect(aparato.locator('[aria-current="true"]')).toContainText('A dónde vamos');
});

test('al abrirse, el botón se queda bajo el dedo', async ({ page }) => {
  await page.goto('/es');
  const boton = profundimetro(page).locator('summary');
  const cerrado = await boton.boundingBox();
  await boton.click();
  await expect(profundimetro(page).getByRole('link', { name: /Superficie/ })).toBeVisible();
  expect(await boton.boundingBox()).toEqual(cerrado);
});

test('el botón del profundímetro se anuncia con la lectura que se ve', async ({ page }) => {
  await page.goto('/es');
  await centrar(page, 'experiencias');
  await expect(profundimetro(page).locator('summary')).toHaveAccessibleName('Profundidad y secciones: 5 m');
});

test('cambiar de idioma conserva la sección', async ({ page }) => {
  await page.goto('/es');
  await centrar(page, 'destinos');
  await expect(page.locator('[data-selector-idioma]')).toHaveAttribute('href', '/en#destinos');
});

test('los títulos partidos conservan su nombre accesible', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('h1 .letra').first()).toBeAttached();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Vamos a ver ballenas en Zihuatanejo' }),
  ).toBeVisible();
});

for (const [ruta, titulo] of [
  ['/es', 'h1'],
  ['/es#destinos', '#destinos h2'],
] as const) {
  test(`el título que ya se está leyendo empieza a moverse desde su sitio (${ruta})`, async ({ page }) => {
    // Se mira el primer cuadro con letras partidas: ahí se vería el parpadeo o el salto.
    await page.addInitScript((selector) => {
      const mirar = () => {
        const letras = [...document.querySelectorAll<HTMLElement>(`${selector} .letra`)];
        if (letras.length === 0) return requestAnimationFrame(mirar);
        const estilos = letras.map((letra) => getComputedStyle(letra));
        const subidas = estilos.map((e, i) => new DOMMatrix(e.transform).m42 / letras[i]!.offsetHeight);
        Object.assign(window, {
          primerCuadro: {
            opacidad: Math.min(...estilos.map((e) => Number(e.opacity))),
            salto: Math.max(...subidas.map(Math.abs)),
          },
        });
      };
      requestAnimationFrame(mirar);
    }, titulo);
    await page.goto(ruta);
    const cuadro = await page.waitForFunction(
      () => (window as unknown as { primerCuadro?: { opacidad: number; salto: number } }).primerCuadro,
    );
    const { opacidad, salto } = (await cuadro.jsonValue())!;
    expect(opacidad).toBe(1);
    expect(salto).toBeLessThan(0.1);
  });
}

test('partir el título no le cambia el ancho', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  const anchoDelTexto = () =>
    page.locator('h1').evaluate((h1) => {
      const rango = document.createRange();
      rango.selectNodeContents(h1);
      return rango.getBoundingClientRect().width;
    });
  const entero = await anchoDelTexto();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('h1 .letra').first()).toBeAttached();
  await expect.poll(async () => Math.abs((await anchoDelTexto()) - entero)).toBeLessThan(1);
});

test('el foco del profundímetro se ve sobre su propio fondo', async ({ page }) => {
  await page.goto('/es');
  const boton = profundimetro(page).locator('summary');
  await boton.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(boton).toBeFocused();
  await expect(boton).toHaveCSS('outline-color', 'rgb(242, 251, 250)');
  await expect(boton).toHaveCSS('outline-offset', '-5px');
});

test('en el menú, el foco también se ve sobre el renglón claro de la sección actual', async ({ page }) => {
  await page.goto('/es');
  const aparato = profundimetro(page);
  await aparato.locator('summary').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const actual = aparato.getByRole('link', { name: /Superficie/ });
  await expect(actual).toBeFocused();
  await expect(actual).toHaveCSS('background-color', 'rgb(242, 251, 250)');
  await expect(actual).toHaveCSS('outline-color', 'rgb(3, 25, 45)');
  await expect(actual).toHaveCSS('outline-offset', '-3px');
});

for (const [idioma, width, height, letra] of [
  ['es', 375, 812, 16],
  ['es', 375, 568, 16],
  ['es', 375, 568, 32],
  ['en', 1280, 800, 16],
  ['en', 1280, 800, 32],
] as const) {
  test(`con Tab ningún enlace queda bajo el profundímetro (/${idioma}, ${width}×${height}, letra de ${letra})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto(`/${idioma}`);
    await page.addStyleTag({ content: `html { font-size: ${letra}px }` });
    const enlaces = await page.locator('header a, main a').count();
    const tapados: string[] = [];
    // El primer Tab es «Ir al contenido»; después, todos los enlaces de la página en orden.
    await page.keyboard.press('Tab');
    for (let i = 0; i < enlaces; i++) {
      await page.keyboard.press('Tab');
      const tapado = await page.evaluate(() => {
        const enlace = document.activeElement!;
        const a = enlace.getBoundingClientRect();
        const b = document.querySelector('.profundimetro')!.getBoundingClientRect();
        const seCruzan = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        return seCruzan ? (enlace.getAttribute('aria-label') ?? enlace.textContent) : null;
      });
      if (tapado) tapados.push(tapado);
    }
    await page.keyboard.press('Tab');
    await expect(page.locator('.profundimetro summary')).toBeFocused();
    expect(tapados).toEqual([]);
  });
}

test('al salir con el teclado, el menú abierto se cierra y no tapa la página', async ({ page }) => {
  await page.goto('/es');
  const aparato = profundimetro(page);
  await aparato.locator('summary').focus();
  await page.keyboard.press('Enter');
  const superficie = aparato.getByRole('link', { name: /Superficie/ });
  await page.keyboard.press('Tab');
  await expect(superficie).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(superficie).toBeHidden();
});

test('con la letra al doble el menú abierto cabe en un celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/es');
  await page.addStyleTag({ content: 'html { font-size: 32px }' });
  const aparato = profundimetro(page);
  await aparato.locator('summary').click();
  for (const enlace of await aparato.getByRole('link').all())
    await expect(enlace).toBeInViewport({ ratio: 1 });
});

test('sin JavaScript los títulos se ven y el profundímetro es un menú', async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexto.newPage();
  await page.goto('/es');
  await expect(page.getByRole('heading', { name: 'Lo que hacemos en el agua' })).toBeVisible();
  const destinos = profundimetro(page).getByRole('link', { name: /A dónde vamos/ });
  await expect(destinos).toBeHidden();
  await profundimetro(page).locator('summary').click();
  await destinos.click();
  await expect(page).toHaveURL('/es#destinos');
  await contexto.close();
});

test('el agua se mueve', async ({ page }) => {
  await page.goto('/es');
  const animaciones = () =>
    page.evaluate(() => document.getAnimations().map((a) => (a as CSSAnimation).animationName));
  await expect.poll(animaciones).toEqual(expect.arrayContaining(['oleaje', 'luz']));
  await expect(page.locator('canvas')).toBeVisible();
});

test.describe('con menos movimiento', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('no se parten títulos ni hay partículas, y el profundímetro sigue', async ({ page }) => {
    await page.goto('/es');
    await centrar(page, 'destinos');
    await expect(page.getByTestId('metros')).toHaveText('12 m');
    await expect(page.locator('.letra')).toHaveCount(0);
    await expect(page.locator('canvas')).toBeHidden();
  });

  test('nada se anima, tampoco al abrir el menú', async ({ page }) => {
    await page.goto('/es');
    await profundimetro(page).locator('summary').click();
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});
