import { expect, test, type Page } from '@playwright/test';

const centrar = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));

const profundimetro = (page: Page) => page.getByRole('navigation', { name: 'Profundidad y secciones' });

/** Lo que marca el final de la página. */
const FONDO = { metros: '0 m', nombre: 'Contacto' };

const abrirMenu = (page: Page) => profundimetro(page).locator('summary').click();

/** Los 5 m avisan que el JavaScript ya midió la página: el «0 m» del inicio es el del servidor. */
const esperarScript = async (page: Page) => {
  await centrar(page, '#experiencias');
  await expect(page.getByTestId('metros')).toHaveText('5 m');
};

/** Lo mismo que buscar con Ctrl+F. */
const buscar = (page: Page, texto: string) =>
  page.evaluate((t) => (window as unknown as { find: (t: string) => boolean }).find(t), texto);

test('el profundímetro marca la profundidad de cada sección', async ({ page }) => {
  await page.goto('/es');
  const lectura = page.getByTestId('metros');
  await expect(lectura).toHaveText('0 m');
  await centrar(page, '#experiencias');
  await expect(lectura).toHaveText('5 m');
  await centrar(page, '#destinos');
  await expect(lectura).toHaveText('18 m');
});

test('la foto es el tramo de 0 a 5 m: la lectura baja metro a metro', async ({ page }) => {
  await page.goto('/es');
  const lectura = page.getByTestId('metros');
  await centrar(page, '.agua');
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

for (const [width, height] of [
  [1080, 1920],
  [1440, 2560],
] as const) {
  test(`en una pantalla muy alta la lectura va de la superficie al fondo (${width}×${height})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/es');
    const lectura = page.getByTestId('metros');
    const irA = (y: number) => page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
    await irA(1e6);
    await expect(lectura).toHaveText(FONDO.metros);
    await expect(profundimetro(page).locator('[aria-current="true"]')).toContainText(FONDO.nombre);
    await irA(0);
    await expect(lectura).toHaveText('0 m');
  });
}

test('la lectura llega al fondo aunque la página crezca después de cargar', async ({ page }) => {
  await page.goto('/es');
  await esperarScript(page);
  await page.addStyleTag({ content: 'html { font-size: 32px }' });
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 200) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
    }
  });
  await expect(page.getByTestId('metros')).toHaveText(FONDO.metros);
  await expect(profundimetro(page).locator('[aria-current="true"]')).toContainText(FONDO.nombre);
});

test('se abre con teclado, navega y señala la sección actual', async ({ page }) => {
  await page.goto('/es');
  const aparato = profundimetro(page);
  await aparato.locator('summary').focus();
  await page.keyboard.press('Enter');
  await aparato.getByRole('link', { name: /Destinos/ }).click();
  await expect(page).toHaveURL('/es#destinos');
  await expect(aparato.locator('[aria-current="true"]')).toContainText('Destinos');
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
  await centrar(page, '#experiencias');
  await expect(profundimetro(page).locator('summary')).toHaveAccessibleName('Profundidad y secciones: 5 m');
});

test('desde el menú se cambia de idioma sin perder la sección', async ({ page }) => {
  await page.goto('/es');
  await centrar(page, '#destinos');
  await abrirMenu(page);
  await profundimetro(page).getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en#destinos');
  await expect(page.getByTestId('metros')).toHaveText('18 m');
});

test('en la superficie, el idioma del menú lleva al inicio de la otra versión', async ({ page }) => {
  await page.goto('/es');
  await abrirMenu(page);
  await profundimetro(page).getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en');
});

test('el menú se cierra con Escape y al tocar fuera', async ({ page }) => {
  await page.goto('/es');
  const boton = profundimetro(page).locator('summary');
  const superficie = profundimetro(page).getByRole('link', { name: /Superficie/ });
  await boton.click();
  await page.keyboard.press('Tab');
  await expect(superficie).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(superficie).toBeHidden();
  await expect(boton).toBeFocused();
  await boton.click();
  await expect(superficie).toBeVisible();
  await page.locator('h1').click();
  await expect(superficie).toBeHidden();
});

for (const [ruta, titulo, texto] of [
  ['/es', 'h1', 'Ven a ver ballenas en Zihuatanejo'],
  ['/es#destinos', '#destinos h2', '¿A dónde quieres ir?'],
] as const) {
  test(`el título que ya se está leyendo se mueve desde su sitio y vuelve a ser texto (${ruta})`, async ({
    page,
  }) => {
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
            nombre: document.querySelector(selector)!.getAttribute('aria-label'),
          },
        });
      };
      requestAnimationFrame(mirar);
    }, titulo);
    await page.goto(ruta);
    const cuadro = await page.waitForFunction(
      () =>
        (window as unknown as { primerCuadro?: { opacidad: number; salto: number; nombre: string } })
          .primerCuadro,
    );
    const { opacidad, salto, nombre } = (await cuadro.jsonValue())!;
    expect(opacidad).toBe(1);
    expect(salto).toBeLessThan(0.1);
    // Mientras está en letras sueltas, un lector de pantalla oye el título completo.
    expect(nombre).toBe(texto);
    // Al terminar se puede buscar y traducir: ya no queda en pedazos.
    await expect(page.locator(titulo).locator('.letra')).toHaveCount(0);
    expect(await buscar(page, texto)).toBe(true);
  });
}

test('el título de más abajo espera entero y se asienta al llegar', async ({ page }) => {
  await page.goto('/es');
  const titulo = page.locator('#destinos h2');
  await expect(titulo).toHaveCSS('opacity', '0');
  expect(await buscar(page, '¿A dónde quieres ir?')).toBe(true);
  await centrar(page, '#destinos');
  await expect(titulo.locator('.letra').first()).toBeVisible();
  await expect(titulo).toHaveCSS('opacity', '1');
  await expect(titulo.locator('.letra')).toHaveCount(0);
});

test('un título traducido por el navegador se ve al llegar', async ({ page }) => {
  const errores: string[] = [];
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('/en');
  const titulo = page.locator('#destinos h2');
  await expect(titulo).toHaveCSS('opacity', '0');
  // Así deja el texto el traductor de Chrome.
  await titulo.evaluate((h2) => (h2.innerHTML = '<font><font>Wohin möchtest du?</font></font>'));
  await centrar(page, '#destinos');
  await expect(titulo).toHaveCSS('opacity', '1');
  await expect(titulo).toHaveText('Wohin möchtest du?');
  expect(errores).toEqual([]);
});

test('al imprimir se leen también los títulos a los que no se ha llegado', async ({ page }) => {
  await page.goto('/es');
  const titulo = page.locator('#destinos h2');
  await expect(titulo).toHaveCSS('opacity', '0');
  await page.emulateMedia({ media: 'print' });
  await expect(titulo).toHaveCSS('opacity', '1');
});

test('si la letra tarda en llegar, la página casi no se mueve', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.route('**/*.woff2', async (ruta) => {
    await new Promise((listo) => setTimeout(listo, 1500));
    await ruta.continue();
  });
  await page.addInitScript(() => {
    const cuenta = { saltos: 0 };
    Object.assign(window, { cuenta });
    new PerformanceObserver((lista) => {
      for (const salto of lista.getEntries()) cuenta.saltos += (salto as unknown as { value: number }).value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('/es');
  await page.evaluate(() => document.fonts.ready);
  // El título ya se partió, se movió y volvió a ser texto.
  await expect(page.locator('h1 .letra').first()).toBeAttached();
  await expect(page.locator('h1 .letra')).toHaveCount(0);
  const saltos = await page.evaluate(
    () => (window as unknown as { cuenta: { saltos: number } }).cuenta.saltos,
  );
  expect(saltos).toBeLessThan(0.1);
});

test('partir el título no le cambia el ancho', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  const entero = await page.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector('h1')!;
    const ancho = () => {
      const rango = document.createRange();
      rango.selectNodeContents(h1);
      return rango.getBoundingClientRect().width;
    };
    const antes = ancho();
    // Se mide en cuanto se parte: al terminar vuelve a ser texto normal y ya no probaría nada.
    const alPartir = new Promise<number>((listo) => {
      new MutationObserver((_, observador) => {
        if (!h1.querySelector('.letra')) return;
        observador.disconnect();
        listo(ancho());
      }).observe(h1, { childList: true });
    });
    Object.assign(window, { alPartir });
    return antes;
  });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const despues = await page.evaluate(() => (window as unknown as { alPartir: Promise<number> }).alPartir);
  expect(Math.abs(despues - entero)).toBeLessThan(1);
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
    // Las flechas de la galería salen al final, ya medido el carril: contar antes deja paradas fuera.
    await expect(page.locator('.flechas')).not.toHaveAttribute('hidden');
    // No se enfoca lo oculto (preguntas cerradas, fichas sin elegir). El grupo de destinos es una parada.
    const paradas = await page
      .locator(
        'header a, main a:not(details a), main button, main summary, main input:checked, main [tabindex="0"], ' +
          // Los campos del formulario; el campo trampa está oculto y no cuenta.
          'main form :is(input:not([type="radio"]), select, textarea)',
      )
      .filter({ visible: true })
      .count();
    const tapados: string[] = [];
    let recorridas = 0;
    // El primer Tab es «Ir al contenido»; después, todo lo que hay en la página, en orden.
    await page.keyboard.press('Tab');
    for (; recorridas <= paradas; recorridas++) {
      await page.keyboard.press('Tab');
      const { fin, tapado } = await page.evaluate(() => {
        const foco = document.activeElement!;
        const a = foco.getBoundingClientRect();
        const b = document.querySelector('.profundimetro')!.getBoundingClientRect();
        const seCruzan = a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        return {
          fin: foco.closest('.profundimetro') !== null,
          // El carril ocupa todo el ancho: el aparato cubre una esquina, no lo tapa. Sus enlaces sí cuentan.
          tapado:
            seCruzan && !foco.matches('[role="region"]')
              ? (foco.getAttribute('aria-label') ?? foco.textContent)
              : null,
        };
      });
      if (fin) break;
      if (tapado) tapados.push(tapado);
    }
    expect(recorridas).toBe(paradas);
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

test('con la letra al doble se alcanza todo el menú en un celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/es');
  await page.addStyleTag({ content: 'html { font-size: 32px }' });
  const aparato = profundimetro(page);
  await abrirMenu(page);
  // La lista ya no cabe entera: se desplaza, y cada enlace se alcanza con el dedo.
  await expect(aparato.locator('ul')).toBeInViewport({ ratio: 1 });
  for (const enlace of await aparato.getByRole('link').all()) {
    await enlace.scrollIntoViewIfNeeded();
    // 0.99: al desplazar por fracciones de píxel, el navegador deja décimas fuera.
    await expect(enlace).toBeInViewport({ ratio: 0.99 });
  }
});

test('con zoom de 400 % se alcanza todo el menú', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await page.goto('/es');
  const aparato = profundimetro(page);
  await abrirMenu(page);
  await expect(aparato.locator('ul')).toBeInViewport({ ratio: 1 });
  for (const enlace of await aparato.getByRole('link').all()) {
    await enlace.focus();
    await expect(enlace).toBeInViewport({ ratio: 1 });
  }
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('los títulos se ven y el profundímetro es un menú', async ({ page }) => {
    await page.goto('/es');
    await expect(page.getByRole('heading', { name: 'Elige tu experiencia en el mar' })).toBeVisible();
    const destinos = profundimetro(page).getByRole('link', { name: /Destinos/ });
    await expect(destinos).toBeHidden();
    await abrirMenu(page);
    await destinos.click();
    await expect(page).toHaveURL('/es#destinos');
  });
});

test('el agua se mueve', async ({ page }) => {
  await page.goto('/es');
  const animaciones = () =>
    page.evaluate(() => document.getAnimations().map((a) => (a as CSSAnimation).animationName));
  await expect.poll(animaciones).toEqual(expect.arrayContaining(['oleaje', 'luz']));
  await expect(page.locator('canvas')).toBeVisible();
});

test('si se quita «menos movimiento» con la página abierta, las partículas aparecen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  await esperarScript(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('canvas').scrollIntoViewIfNeeded();
  const pintados = () =>
    page.locator('canvas').evaluate((lienzo: HTMLCanvasElement) =>
      lienzo.width === 0
        ? 0
        : lienzo
            .getContext('2d')!
            .getImageData(0, 0, lienzo.width, lienzo.height)
            .data.filter((_, i) => i % 4 === 3)
            .filter((alfa) => alfa > 0).length,
    );
  await expect.poll(pintados).toBeGreaterThan(0);
});

test.describe('con menos movimiento', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('no se parten títulos ni hay partículas, y el profundímetro sigue', async ({ page }) => {
    await page.goto('/es');
    await centrar(page, '#destinos');
    await expect(page.getByTestId('metros')).toHaveText('18 m');
    await expect(page.locator('.letra')).toHaveCount(0);
    await expect(page.locator('canvas')).toBeHidden();
  });

  test('nada se anima, tampoco al abrir el menú', async ({ page }) => {
    await page.goto('/es');
    await abrirMenu(page);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});
