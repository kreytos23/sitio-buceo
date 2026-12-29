import { expect, test, type Page } from '@playwright/test';

/** Lo que distingue una tarjeta del texto suelto: fondo propio y aire entre su orilla y lo que lleva. */
const tarjetas = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((lista) =>
    lista.map((li) => {
      const { backgroundColor, backgroundImage } = getComputedStyle(li);
      const caja = li.getBoundingClientRect();
      const titulo = li.querySelector('h3')!.getBoundingClientRect();
      return {
        conFondo: backgroundColor !== 'rgba(0, 0, 0, 0)' || backgroundImage !== 'none',
        aire: Math.round(titulo.left - caja.left),
        izquierda: Math.round(caja.left),
        arriba: caja.top,
        abajo: caja.bottom,
      };
    }),
  );

for (const ancho of [320, 390, 768]) {
  test(`destinos en tarjetas y los pendientes juntos (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 844 });
    await page.goto('/es');
    const lista = await tarjetas(page, '#destinos .rutas > li');
    expect(lista).toHaveLength(6);
    expect(new Set(lista.map((t) => t.izquierda)).size).toBe(1);
    for (const { conFondo, aire } of lista) {
      expect(conFondo).toBe(true);
      expect(aire).toBeGreaterThanOrEqual(16);
    }
    const separacion = lista.slice(1).map((t, i) => Math.round(t.arriba - lista[i]!.abajo));
    for (const s of separacion.slice(0, 3)) expect(s).toBeGreaterThanOrEqual(12);
    expect(separacion.slice(3)).toEqual([0, 0]);
  });
}

test('en celular el botón de cada pendiente se puede tocar y dice por quién pregunta', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/es');
  for (const nombre of ['Revillagigedo', 'Michoacán', 'Caribe mexicano']) {
    const enlace = page.getByRole('link', { name: `Pregunta por WhatsApp: ${nombre}`, exact: true });
    const caja = (await enlace.boundingBox())!;
    expect(Math.min(caja.width, caja.height)).toBeGreaterThanOrEqual(44);
    await expect(enlace.locator('svg')).toBeVisible();
  }
});

for (const ancho of [320, 390]) {
  test(`cursos en tarjetas, sin desbordarse ni con la letra al doble (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 844 });
    for (const idioma of ['es', 'en']) {
      await page.goto(`/${idioma}`);
      for (const { conFondo, aire } of await tarjetas(page, '#cursos .cursos > li')) {
        expect(conFondo).toBe(true);
        expect(aire).toBeGreaterThanOrEqual(16);
      }
      await page.addStyleTag({ content: 'html { font-size: 32px }' });
      const fuera = await page.locator('#cursos .cursos > li').evaluateAll((lista) =>
        lista.flatMap((li) => {
          const limite = li.getBoundingClientRect().right;
          const partes = [...li.querySelectorAll('h3, p, a, .precio, .precio span')];
          return partes
            .filter((el) => el.getBoundingClientRect().right > limite || el.scrollWidth > el.clientWidth + 1)
            .filter((el) => getComputedStyle(el).display !== 'inline')
            .map((el) => el.textContent);
        }),
      );
      expect(fuera, idioma).toEqual([]);
    }
  });
}

test('en computadora los cursos siguen debajo de su buzo, sin tarjeta', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/es');
  for (const { conFondo, aire } of await tarjetas(page, '#cursos .cursos > li'))
    expect({ conFondo, aire }).toEqual({ conFondo: false, aire: 0 });
});
