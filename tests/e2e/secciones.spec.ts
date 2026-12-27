import { expect, test, type Locator, type Page } from '@playwright/test';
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

const cursosEsperados = {
  es: {
    cursos: [
      ['Bautizo de buceo', 'del bautizo de buceo', 'Hasta 12 m', 'Desde los 10 años', '$1,900 MXN'],
      ['Open Water Diver', 'del curso Open Water Diver', 'Hasta 18 m', 'Desde los 10 años', '$8,500 MXN'],
      [
        'Advanced Open Water',
        'del curso Advanced Open Water',
        'Hasta 30 m',
        'Desde los 12 años',
        '$7,500 MXN',
      ],
    ],
    mensaje: (curso: string) =>
      `Hola David, vi tu página y quiero información ${curso} en Zihuatanejo. ¿Qué fechas hay?`,
    nota: 'Profundidad máxima de PADI para mayores de 15 años. Cursos y precios de ejemplo: David confirma la lista.',
  },
  en: {
    cursos: [
      [
        'Discover Scuba Diving',
        'the Discover Scuba Diving experience',
        'Up to 12 m',
        'Ages 10 and up',
        '$1,900 MXN',
      ],
      ['Open Water Diver', 'the Open Water Diver course', 'Up to 18 m', 'Ages 10 and up', '$8,500 MXN'],
      ['Advanced Open Water', 'the Advanced Open Water course', 'Up to 30 m', 'Ages 12 and up', '$7,500 MXN'],
    ],
    mensaje: (curso: string) =>
      `Hi David, I saw your website and I'd like details about ${curso} in Zihuatanejo. What dates are available?`,
    nota: 'PADI maximum depth for ages 15 and up. Sample courses and prices: David will confirm the list.',
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: cada curso dice hasta dónde baja, para quién es, cuánto cuesta y abre WhatsApp`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const { cursos, mensaje, nota } = cursosEsperados[idioma];
    const { preguntar, ejemplo } = marco[idioma];
    await expect(page.locator('#cursos').getByText(nota)).toBeVisible();
    await expect(page.locator('#cursos li')).toHaveCount(3);
    for (const [nombre, medio, hondo, edad, precio] of cursos) {
      const curso = page
        .locator('#cursos li')
        .filter({ has: page.getByRole('heading', { name: nombre, exact: true }) });
      for (const dato of [hondo, edad, precio, ejemplo]) await expect(curso).toContainText(dato);
      const enlace = curso.getByRole('link', { name: `${preguntar}: ${nombre}`, exact: true });
      expect(await mensajeDe(enlace)).toBe(mensaje(medio));
    }
  });
}

/** Alto de la línea de cada curso: es lo que cuelga, a escala. */
const cabos = (page: Page) =>
  page.locator('#cursos li').evaluateAll((lista) =>
    lista.map((li) => {
      const cuerpo = li.querySelector('.curso-cuerpo')!;
      const enEscritorio = getComputedStyle(li, '::before').content !== 'none';
      const linea = getComputedStyle(enEscritorio ? li : cuerpo, '::before');
      return {
        alto: parseFloat(linea.height),
        arriba: li.getBoundingClientRect().top,
        animacion: linea.animationName,
      };
    }),
  );

for (const ancho of [375, 1280]) {
  test(`las líneas de los cursos miden en proporción a su profundidad (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    await page.goto('/es');
    const [bautizo, abierto, avanzado] = await cabos(page);
    expect(bautizo!.alto).toBeGreaterThan(48);
    expect(abierto!.alto / bautizo!.alto).toBeCloseTo(18 / 12, 2);
    expect(avanzado!.alto / bautizo!.alto).toBeCloseTo(30 / 12, 2);
    // En escritorio cuelgan del mismo punto; en celular van una tras otra.
    if (ancho >= 768) expect(new Set([bautizo!.arriba, abierto!.arriba, avanzado!.arriba]).size).toBe(1);
  });
}

test('la línea baja al entrar en pantalla', async ({ page }) => {
  await page.goto('/es');
  expect((await cabos(page)).map((c) => c.animacion)).toEqual(['cabo', 'cabo', 'cabo']);
});

test('con menos movimiento las líneas se ven completas', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  expect((await cabos(page)).map((c) => c.animacion)).toEqual(['none', 'none', 'none']);
});

for (const [idioma, caso] of [
  [
    'es',
    {
      titulo: 'Baja con un instructor PADI',
      pasos: ['Primero, tu salud', 'Después, aguas tranquilas', 'Siempre, un límite'],
      pendientes:
        'Por confirmar: número de instructor, seguro, primeros auxilios y oxígeno a bordo, tamaño de los grupos.',
      instagram: 'Conoce a David en Instagram',
    },
  ],
  [
    'en',
    {
      titulo: 'Dive with a PADI instructor',
      pasos: ['Your health comes first', 'Then, calm water', 'Always, a limit'],
      pendientes: 'To be confirmed: instructor number, insurance, first aid and oxygen on board, group size.',
      instagram: 'Meet David on Instagram',
    },
  ],
] as const) {
  test(`/${idioma}: seguridad explica los tres pasos y dice lo que falta confirmar`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#seguridad');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(caso.titulo);
    await expect(seccion.getByRole('listitem').getByRole('heading')).toHaveText([...caso.pasos]);
    await expect(seccion.getByText(caso.pendientes, { exact: true })).toBeVisible();
    await expect(seccion.getByRole('link', { name: caso.instagram })).toHaveAttribute(
      'href',
      marca.instagram.valor,
    );
  });
}

for (const [idioma, titulo, texto, nombre] of [
  [
    'es',
    'Lo que cuentan quienes ya salieron con David',
    'Las opiniones completas están en Google Maps, tal como las escribió cada persona.',
    'Leer las reseñas en Google',
  ],
  [
    'en',
    'What people say after a trip with David',
    'The full reviews are on Google Maps, just as each person wrote them.',
    'Read the reviews on Google',
  ],
] as const) {
  test(`/${idioma}: sin reseñas no quedan huecos y se enlaza a Google`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#resenas');
    await expect(seccion.getByRole('heading')).toHaveText(titulo);
    await expect(seccion.getByText(texto)).toBeVisible();
    await expect(seccion.getByRole('link', { name: nombre })).toHaveAttribute('href', marca.google.valor);
    await expect(seccion.locator('ul, blockquote')).toHaveCount(0);
  });
}
