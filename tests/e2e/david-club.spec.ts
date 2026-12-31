import { expect, test, type Page } from '@playwright/test';
import { marca } from '@/contenido/marca';

const casos = {
  es: {
    titulo: 'Conoce a David Hernández',
    datos: [
      'Instructor PADI',
      'Freediver',
      'Guía de turismo NOM-09',
      'Guía de ballenas',
      'Guía de Snorkel',
      'Zihuatanejo',
    ],
    etapas: ['Sus primeras inmersiones', 'El camino a instructor', 'Su trabajo hoy'],
    relleno: 'Texto de ejemplo: David escribirá su historia.',
    foto: 'David Hernández con su equipo de buceo en una lancha',
    club: 'Club de buzos en Zihuatanejo',
    puntos: ['Próximas expediciones', 'Nuevos cursos', 'Fuera del agua'],
    unirse: 'Únete al club',
    mensaje: 'me certifiqué contigo y quiero unirme al club de buzos',
    cursos: 'Conoce los cursos',
    destacado: 'Aquí va el video principal de David',
  },
  en: {
    titulo: 'Meet David Hernández',
    datos: [
      'PADI instructor',
      'Freediver',
      'NOM-09 tourism guide',
      'Whale watching guide',
      'Snorkel guide',
      'Zihuatanejo',
    ],
    etapas: ['His first dives', 'The road to instructor', 'His work today'],
    relleno: 'Sample text: David will write his own story.',
    foto: 'David Hernández in his dive gear on a boat',
    club: "A divers' club in Zihuatanejo",
    puntos: ['Upcoming expeditions', 'New courses', 'Out of the water'],
    unirse: 'Join the club',
    mensaje: "I got certified with you and would like to join the divers' club",
    cursos: 'See the courses',
    destacado: "David's main video goes here",
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: David se presenta con su foto, sus datos y su historia, y se avisa que es de ejemplo`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#david');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(caso.titulo);
    await expect(seccion.getByRole('img', { name: caso.foto })).toBeVisible();
    await expect(seccion.locator('.credenciales h3')).toHaveText([...caso.datos]);
    await expect(seccion.locator('.historia h3')).toHaveText([...caso.etapas]);
    await expect(seccion.getByText(caso.relleno)).toBeVisible();
    // Un lector de pantalla no lo pronuncia como español ni como inglés.
    await expect(seccion.locator('.historia p').first()).toHaveAttribute('lang', 'la');
    await expect(seccion.getByRole('link', { name: 'Instagram' })).toHaveAttribute(
      'href',
      marca.instagram.valor,
    );
    await expect(seccion.getByRole('link', { name: 'TikTok' })).toHaveAttribute('href', marca.tiktok.valor);
  });

  test(`/${idioma}: el club dice qué ofrece y cómo entrar, y a quien no se ha certificado lo lleva a los cursos`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#club');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(caso.club);
    await expect(seccion.getByRole('heading', { level: 3 })).toHaveText([...caso.puntos]);
    const unirse = seccion.getByRole('link', { name: caso.unirse });
    const url = new URL((await unirse.getAttribute('href'))!);
    expect(url.origin).toBe('https://wa.me');
    expect(url.searchParams.get('text')).toContain(caso.mensaje);
    await expect(seccion.getByRole('link', { name: caso.cursos })).toHaveAttribute('href', '#cursos');
  });

  test(`/${idioma}: el sitio del video principal está a la vista mientras llega`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    await expect(page.locator('#galeria').getByText(caso.destacado)).toBeVisible();
  });
}

const mover = (page: Page) =>
  page.evaluate(() =>
    ['.guia', '.grupo svg', '.credenciales li'].map(
      (s) => getComputedStyle(document.querySelector(s)!).animationName,
    ),
  );

test('el buzo de la historia baja y los del club se reúnen al llegar', async ({ page }) => {
  await page.goto('/es');
  expect(await mover(page)).toEqual(['descender', 'reunirse', 'asomar']);
});

test('con menos movimiento David y el club se ven completos y quietos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  expect(await mover(page)).toEqual(['none', 'none', 'none']);
});

for (const ancho of [320, 768, 1280]) {
  test(`la cara de David no se recorta y nada se encima (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/es');
    const foto = (await page.locator('#david img').first().boundingBox())!;
    // La original es 4:5: con esa proporción no se pierde nada.
    expect(foto.height / foto.width).toBeCloseTo(1.25, 1);
    const encimados = await page.locator('#david').evaluate((seccion) => {
      const cajas = [...seccion.querySelectorAll('h2, h3, p, img, a')].map((el) =>
        el.getBoundingClientRect(),
      );
      return cajas.filter((a, i) =>
        cajas.some(
          (b, j) =>
            j > i &&
            a.left < b.right - 1 &&
            b.left < a.right - 1 &&
            a.top < b.bottom - 1 &&
            b.top < a.bottom - 1,
        ),
      ).length;
    });
    expect(encimados).toBe(0);
  });
}
