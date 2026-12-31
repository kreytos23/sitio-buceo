import { expect, test, type Page } from '@playwright/test';
import { marca } from '@/contenido/marca';

const CASOS = {
  es: {
    agenda: 'Próximas salidas',
    filas: [
      ['febrero de 2027', 'Ballena azul y ballena gris', 'Loreto y Bahía Magdalena'],
      ['18 de julio de 2027', 'Día de la Buza PADI', 'Lugar por confirmar'],
      ['septiembre de 2027', 'Buceo en cenotes', 'Caribe mexicano'],
      ['noviembre y diciembre de 2027', 'Corrida de la sardina', 'Bahía Magdalena'],
    ],
    mas: 'Más información',
    preguntar: 'Pregunta por WhatsApp',
    volver: 'Todos los destinos',
    ejemplo: 'Texto de ejemplo',
    paginas: [
      ['ballenas-baja', 'Expedición de ballenas en Baja California Sur'],
      ['sardine-run', 'Expedición a la corrida de la sardina'],
    ],
    proxima: 'Próxima salida: noviembre y diciembre de 2027',
    aviso: 'Temporada de ballenas hasta el 20 de marzo',
    cerrar: 'Cerrar aviso',
  },
  en: {
    agenda: 'Upcoming trips',
    filas: [
      ['February 2027', 'Blue and gray whales', 'Loreto and Magdalena Bay'],
      ['July 18, 2027', "PADI Women's Dive Day", 'Location to be confirmed'],
      ['September 2027', 'Cenote diving', 'Mexican Caribbean'],
      ['November and December 2027', 'Sardine run', 'Magdalena Bay'],
    ],
    mas: 'More information',
    preguntar: 'Ask on WhatsApp',
    volver: 'All destinations',
    ejemplo: 'Sample text',
    paginas: [
      ['ballenas-baja', 'Whale expedition in Baja California Sur'],
      ['sardine-run', 'Sardine run expedition'],
    ],
    proxima: 'Next trip: November and December 2027',
    aviso: 'Whale season until March 20',
    cerrar: 'Close notice',
  },
} as const;

const irA = (page: Page, id: string) =>
  page.evaluate((x) => document.getElementById(x)!.scrollIntoView({ behavior: 'instant' }), id);

for (const idioma of ['es', 'en'] as const) {
  const t = CASOS[idioma];

  test(`/${idioma}: la agenda enseña las cuatro salidas y cada una lleva a donde sirve`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const agenda = page.locator('#destinos .agenda');
    await expect(agenda.getByRole('heading', { name: t.agenda })).toBeVisible();
    const filas = agenda.getByRole('listitem');
    await expect(filas).toHaveCount(4);
    for (const [i, [cuando, nombre, lugar]] of t.filas.entries()) {
      const fila = filas.nth(i);
      await expect(fila.getByRole('heading')).toHaveText(nombre);
      await expect(fila).toContainText(cuando);
      await expect(fila).toContainText(lugar);
    }
    for (const i of [1, 2]) {
      const enlace = filas.nth(i).getByRole('link', { name: `${t.preguntar}: ${t.filas[i]![1]}` });
      await expect(enlace).toHaveAttribute(
        'href',
        new RegExp(`^https://wa\\.me/${marca.telefono.valor.slice(1)}\\?`),
      );
    }
    await filas
      .nth(3)
      .getByRole('link', { name: `${t.mas}: ${t.filas[3][1]}` })
      .click();
    await expect(page).toHaveURL(`/${idioma}/expediciones/sardine-run`);
  });

  for (const [id, titulo] of t.paginas) {
    test(`/${idioma}/expediciones/${id}: dice cuándo, dónde y qué falta por confirmar`, async ({ page }) => {
      await page.goto(`/${idioma}/expediciones/${id}`);
      const [cuando, nombre, lugar] = t.filas[id === 'ballenas-baja' ? 0 : 3];
      await expect(page).toHaveTitle(`${titulo} | David Hernández`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
      const detalles = page.locator('#detalles');
      await expect(detalles.locator('.ficha')).toContainText(cuando, { ignoreCase: true });
      await expect(detalles.locator('.ficha')).toContainText(lugar);
      await expect(detalles).toContainText(t.ejemplo);
      await expect(detalles.locator('[lang="la"]').first()).toBeVisible();
      await expect(detalles.getByRole('link', { name: `${t.preguntar}: ${nombre}` })).toBeVisible();
      await expect(page.locator('#preguntas details')).toHaveCount(4);
      await expect(page.locator('#otras .otras a')).toHaveCount(4);
      const fotos = await page
        .locator('#otras img')
        .evaluateAll((imagenes) => imagenes.map((x) => (x as HTMLImageElement).getAttribute('src')));
      expect(new Set(fotos).size).toBe(4);
      await page.getByRole('link', { name: t.volver }).click();
      await expect(page).toHaveURL(`/${idioma}#destinos`);
    });
  }

  test(`/${idioma}: el safari anuncia su próxima salida`, async ({ page }) => {
    await page.goto(`/${idioma}/actividades/safari`);
    const enlace = page.locator('#detalles').getByRole('link', { name: t.proxima });
    // Sin subrayado parecería un dato más.
    await expect(enlace).toHaveCSS('text-decoration-line', 'underline');
    await enlace.click();
    await expect(page).toHaveURL(`/${idioma}/expediciones/sardine-run`);
  });

  test(`/${idioma}: el aviso sale al bajar, lleva a las ballenas y no regresa si se cierra`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const aviso = page.locator('.aviso-temporada');
    // La portada ya anuncia la temporada: ahí sobra.
    await page.waitForLoadState('networkidle');
    await expect(aviso).toHaveCount(0);
    await irA(page, 'galeria');
    await expect(aviso.getByRole('link', { name: t.aviso })).toHaveAttribute(
      'href',
      `/${idioma}/actividades/ballenas`,
    );
    // En el contacto taparía el formulario y el pie.
    await irA(page, 'contacto');
    await expect(aviso).toHaveCount(0);
    await irA(page, 'galeria');
    await aviso.getByRole('button', { name: t.cerrar }).click();
    await expect(aviso).toHaveCount(0);
    await page.reload();
    await irA(page, 'cursos');
    await page.waitForTimeout(500);
    await expect(aviso).toHaveCount(0);
  });
}

test('una expedición que no existe es una 404', async ({ page }) => {
  for (const ruta of ['/es/expediciones', '/es/expediciones/cenotes', '/en/expediciones/sardine-run/otra'])
    expect((await page.goto(ruta))!.status(), ruta).toBe(404);
});

test('con el almacenamiento bloqueado, el aviso se cierra igual', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('bloqueado');
      },
    });
  });
  await page.goto('/es');
  await irA(page, 'galeria');
  await page.locator('.aviso-temporada button').click();
  await expect(page.locator('.aviso-temporada')).toHaveCount(0);
});

for (const ancho of [320, 390, 768, 1280])
  test(`a ${ancho} px, ni el aviso ni las páginas nuevas se desbordan o se enciman, con la letra al doble`, async ({
    page,
  }) => {
    test.slow();
    await page.setViewportSize({ width: ancho, height: 800 });
    // Se mide en su sitio, no a media entrada.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const ruta of ['/es', '/en', '/es/expediciones/ballenas-baja', '/en/expediciones/sardine-run'])
      for (const letra of [16, 32]) {
        await page.goto(ruta);
        await page.addStyleTag({ content: `html { font-size: ${letra}px }` });
        const portada = ruta.length === 3;
        if (portada) {
          await irA(page, 'galeria');
          await expect(page.locator('.aviso-temporada')).toBeVisible();
        }
        const fallas = await page.evaluate((conAviso) => {
          const limite = document.documentElement.clientWidth + 1;
          const fuera = [
            ...document.querySelectorAll(
              '.agenda :is(h3, h4, p, a), .aviso-temporada :is(a, button), #actividad :is(h1, p, a), #detalles :is(h2, h3, p, a), #otras :is(p, span)',
            ),
          ]
            .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > limite)
            .filter((el) => getComputedStyle(el).display !== 'inline')
            .map((el) => el.textContent);
          if (!conAviso) return fuera;
          const a = document.querySelector('.aviso-temporada > *')!.getBoundingClientRect();
          const p = document.querySelector('.profundimetro summary')!.getBoundingClientRect();
          const boton = document.querySelector('.aviso-temporada button')!.getBoundingClientRect();
          if (a.right > p.left && a.bottom > p.top) fuera.push('encima del profundímetro');
          if (boton.width < 44 || boton.height < 44) fuera.push('botón chico');
          return fuera;
        }, portada);
        expect(fallas, `${ruta} ${letra}`).toEqual([]);
      }
  });
