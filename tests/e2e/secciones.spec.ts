import { expect, test, type Locator, type Page } from '@playwright/test';
import { marca } from '@/contenido/marca';
import { resenas } from '@/contenido/resenas';

const numero = marca.telefono.valor.slice(1);

/** El mensaje que de verdad se abriría en WhatsApp. */
async function mensajeDe(enlace: Locator) {
  const url = new URL((await enlace.getAttribute('href')) ?? '');
  expect(url.origin + url.pathname).toBe(`https://wa.me/${numero}`);
  return url.searchParams.get('text');
}

const experiencias = {
  es: [
    [
      'Buceo sin certificación',
      'el buceo sin certificación en Zihuatanejo',
      'Zihuatanejo, Guerrero',
      '$1,900 MXN',
    ],
    ['Cursos de certificación', 'un curso de certificación en Zihuatanejo', 'Zihuatanejo, Guerrero', null],
    [
      'Avistamiento de ballenas',
      'el avistamiento de ballenas en Zihuatanejo',
      'Zihuatanejo, Guerrero',
      '$1,500 MXN',
    ],
    [
      'Safari marino',
      'un safari marino en Bahía Magdalena',
      'Bahía Magdalena, Baja California Sur',
      '$4,500 MXN',
    ],
    ['Apnea (freediving)', 'la apnea', 'Lugar por confirmar', '$1,200 MXN'],
  ],
  en: [
    [
      'Discover Scuba Diving',
      'diving without a certification in Zihuatanejo',
      'Zihuatanejo, Guerrero',
      '$1,900 MXN',
    ],
    ['Certification courses', 'a certification course in Zihuatanejo', 'Zihuatanejo, Guerrero', null],
    ['Whale watching', 'whale watching in Zihuatanejo', 'Zihuatanejo, Guerrero', '$1,500 MXN'],
    ['Ocean safari', 'an ocean safari in Magdalena Bay', 'Magdalena Bay, Baja California Sur', '$4,500 MXN'],
    ['Freediving', 'freediving', 'Location to be confirmed', '$1,200 MXN'],
  ],
} as const;

const marco = {
  es: {
    preguntar: 'Pregunta por WhatsApp',
    ejemplo: 'Precio de ejemplo',
    mensaje: (medio: string) => `Hola David, vi tu página y me interesa ${medio}. ¿Qué fechas y precios hay?`,
  },
  en: {
    preguntar: 'Ask on WhatsApp',
    ejemplo: 'Sample price',
    mensaje: (medio: string) =>
      `Hi David, I saw your website and I'm interested in ${medio}. What dates and prices do you have?`,
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: cada actividad dice su lugar y su precio de ejemplo, en el orden de David, y abre WhatsApp con su mensaje`, async ({
    page,
  }) => {
    await page.goto(`/${idioma}`);
    const { preguntar, ejemplo, mensaje } = marco[idioma];
    await expect(page.locator('#experiencias h3')).toHaveText(experiencias[idioma].map(([nombre]) => nombre));
    for (const [nombre, medio, lugar, precio] of experiencias[idioma]) {
      const salida = page
        .locator('#experiencias li')
        .filter({ has: page.getByRole('heading', { name: nombre, exact: true }) });
      await expect(salida.getByText(lugar, { exact: true })).toBeVisible();
      if (precio) await expect(salida).toContainText(precio);
      await expect(salida.getByText(ejemplo)).toHaveCount(precio ? 1 : 0);
      const enlace = salida.getByRole('link', { name: `${preguntar}: ${nombre}`, exact: true });
      await expect(enlace).toHaveText(preguntar);
      expect(await mensajeDe(enlace)).toBe(mensaje(medio));
    }
  });
}

for (const [idioma, etiqueta, nombres, mensaje] of [
  ['es', 'Profundidad y secciones', ['0 m Superficie', '5 m Actividades', '12 m Videos'], 'quiero reservar'],
  ['en', 'Depth and sections', ['0 m Surface', '5 m Activities', '12 m Videos'], 'would like to book'],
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
      [
        'Buceo sin certificación',
        'del buceo sin certificación',
        'Hasta 12 m',
        'Desde los 10 años.',
        '$1,900 MXN',
      ],
      [
        'Open Water Diver',
        'del curso Open Water Diver',
        'Hasta 18 m',
        'Desde los 10 años. Hasta los 11, máximo 12 m.',
        '$8,500 MXN',
      ],
      [
        'Advanced Open Water',
        'del curso Advanced Open Water',
        'Hasta 30 m',
        'Desde los 12 años. Hasta los 14, máximo 21 m.',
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
        'Ages 10 and up.',
        '$1,900 MXN',
      ],
      [
        'Open Water Diver',
        'the Open Water Diver course',
        'Up to 18 m',
        'Ages 10 and up. Through age 11, 12 m max.',
        '$8,500 MXN',
      ],
      [
        'Advanced Open Water',
        'the Advanced Open Water course',
        'Up to 30 m',
        'Ages 12 and up. Through age 14, 21 m max.',
        '$7,500 MXN',
      ],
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

/** Los tres cabos del dibujo: el largo de cada uno es la profundidad de su curso, a escala. */
const cabos = (page: Page) =>
  page.locator('#cursos .cabo').evaluateAll((lista) =>
    lista.map((cabo) => {
      const linea = getComputedStyle(cabo, '::before');
      const buzo = cabo.querySelector('.buzo')!;
      return {
        alto: parseFloat(linea.height),
        arriba: cabo.getBoundingClientRect().top,
        izquierda: cabo.getBoundingClientRect().left,
        texto: buzo.textContent,
        animaciones: [linea.animationName, getComputedStyle(buzo).animationName],
      };
    }),
  );

for (const ancho of [320, 375, 1280, 1920]) {
  test(`los buzos cuelgan en proporción a la profundidad de su curso (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/es');
    const [bautizo, abierto, avanzado] = await cabos(page);
    expect([bautizo!.texto, abierto!.texto, avanzado!.texto]).toEqual(['12 m', '18 m', '30 m']);
    expect(bautizo!.alto).toBeGreaterThan(48);
    expect(abierto!.alto / bautizo!.alto).toBeCloseTo(18 / 12, 2);
    expect(avanzado!.alto / bautizo!.alto).toBeCloseTo(30 / 12, 2);
    // Los tres salen de la misma superficie.
    expect(new Set([bautizo!.arriba, abierto!.arriba, avanzado!.arriba]).size).toBe(1);

    // Cada rótulo cabe en el dibujo y no pisa el cabo de al lado.
    const fuera = await page.locator('#cursos .corte').evaluate((corte) => {
      const marco = corte.getBoundingClientRect();
      const lista = [...corte.querySelectorAll('.cabo')];
      return lista.filter((cabo, i) => {
        const buzo = cabo.querySelector('.buzo')!.getBoundingClientRect();
        const limite = lista[i + 1]?.getBoundingClientRect().left ?? marco.right;
        return buzo.right > limite || buzo.bottom > marco.bottom;
      }).length;
    });
    expect(fuera).toBe(0);

    // En escritorio cada curso queda debajo de su buzo.
    if (ancho >= 768) {
      const cursos = await page
        .locator('#cursos li')
        .evaluateAll((lista) => lista.map((li) => Math.round(li.getBoundingClientRect().left)));
      expect(cursos).toEqual([bautizo, abierto, avanzado].map((c) => Math.round(c!.izquierda)));
    }
  });
}

test('el cabo y su buzo bajan al entrar en pantalla', async ({ page }) => {
  await page.goto('/es');
  expect((await cabos(page)).map((c) => c.animaciones)).toEqual(Array(3).fill(['cabo', 'bajar']));
});

test('con menos movimiento los cabos se ven completos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  expect((await cabos(page)).map((c) => c.animaciones)).toEqual(Array(3).fill(['none', 'none']));
});

test('lo que cuenta el dibujo de los cursos no se anuncia dos veces', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('#cursos .corte')).toHaveAttribute('aria-hidden', 'true');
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
    'Reseñas completas de Google, en el idioma en que se escribieron. Cada nombre lleva a la original.',
    'Leer todas las reseñas en Google',
  ],
  [
    'en',
    'What people say after a trip with David',
    'Full Google reviews, in the language they were written in. Each name links to the original.',
    'Read all the reviews on Google',
  ],
] as const) {
  test(`/${idioma}: las reseñas se leen completas y enlazan a la original en Google`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#resenas');
    await expect(seccion.getByRole('heading')).toHaveText(titulo);
    await expect(seccion.getByText(texto)).toBeVisible();
    await expect(seccion.getByRole('link', { name: nombre })).toHaveAttribute('href', marca.google.valor);
    const citas = seccion.locator('blockquote');
    await expect(citas).toHaveCount(resenas.lista.length);
    for (const [i, { autor, texto: cita, idioma: lengua, enlace }] of resenas.lista.entries()) {
      await expect(citas.nth(i)).toHaveAttribute('lang', lengua);
      // Con sus saltos de línea a la vista y sin recortar ningún renglón.
      expect(await citas.nth(i).innerText()).toBe(cita);
      expect(
        await citas
          .nth(i)
          .locator('p')
          .evaluate((p) => p.scrollHeight - p.clientHeight),
      ).toBeLessThanOrEqual(1);
      await expect(seccion.getByRole('link', { name: autor })).toHaveAttribute('href', enlace);
    }
  });
}

const preguntasEsperadas = {
  es: {
    titulo: 'Antes de entrar al agua',
    primera: 'Nunca he buceado. ¿Puedo empezar?',
    respuesta: 'La edad mínima es de 10 años.',
    ballenas: '¿Es seguro que voy a ver ballenas?',
    fuente: 'Fuente',
    pendientes: 'Por confirmar: qué llevar, cambios por mal clima.',
  },
  en: {
    titulo: 'Before you get in the water',
    primera: 'I have never dived. Can I start?',
    respuesta: 'The minimum age is 10.',
    ballenas: 'Am I sure to see whales?',
    fuente: 'Source',
    pendientes: 'To be confirmed: what to bring, changes due to weather.',
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  test(`/${idioma}: las preguntas se abren con teclado y enlazan a su fuente`, async ({ page }) => {
    const caso = preguntasEsperadas[idioma];
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#preguntas');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(caso.titulo);
    await expect(seccion.locator('summary')).toHaveCount(5);
    await expect(seccion.getByText(caso.pendientes, { exact: true })).toBeVisible();
    const respuesta = seccion.getByText(caso.respuesta);
    await expect(respuesta).toBeHidden();
    await seccion.locator('summary', { hasText: caso.primera }).focus();
    await page.keyboard.press('Enter');
    await expect(respuesta).toBeVisible();
    await expect(seccion.getByRole('link', { name: `${caso.fuente}: ${caso.primera}` })).toHaveAttribute(
      'href',
      'https://blog.padi.com/discover-scuba-diving-faqs/',
    );
    // Lo de las ballenas no sale de ningún tercero: no lleva fuente.
    const ballenas = seccion.locator('details', { hasText: caso.ballenas });
    await ballenas.locator('summary').click();
    await expect(ballenas.getByRole('paragraph')).toBeVisible();
    await expect(ballenas.getByRole('link')).toHaveCount(0);
  });
}

test.describe('secciones sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se leen y las preguntas se abren', async ({ page }) => {
    await page.goto('/es');
    for (const nombre of [
      'Aprende a bucear en Zihuatanejo',
      'Baja con un instructor PADI',
      'Lo que cuentan quienes ya salieron con David',
      'Antes de entrar al agua',
    ])
      await expect(page.getByRole('heading', { name: nombre, exact: true })).toBeVisible();
    await page.locator('#preguntas summary', { hasText: '¿Tengo que saber nadar?' }).click();
    await expect(page.getByText('PADI pide nadar 200 metros')).toBeVisible();
  });
});

test('la lectura baja sección por sección y sube en el ascenso hasta la superficie', async ({ page }) => {
  await page.goto('/es');
  const lectura = page.getByTestId('metros');
  const actual = page.getByRole('navigation').locator('[aria-current="true"]');
  for (const [id, metros, nombre] of [
    ['galeria', '12 m', 'Videos'],
    ['destinos', '18 m', 'Destinos'],
    ['cursos', '25 m', 'Cursos PADI'],
    ['seguridad', '30 m', 'David y seguridad'],
    ['resenas', '40 m', 'Reseñas'],
    ['preguntas', '5 m', 'Preguntas'],
    ['contacto', '0 m', 'Contacto'],
  ] as const) {
    // El principio de la sección a media pantalla: ahí es donde se lee.
    await page.locator(`#${id}`).evaluate((el) => {
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight / 2 + 40, behavior: 'instant' });
    });
    await expect(lectura).toHaveText(metros);
    await expect(actual).toContainText(nombre);
  }
});

test('los dos tramos del ascenso miden el doble: la luz regresa despacio', async ({ page }) => {
  await page.goto('/es');
  const altos = await page
    .locator('.tramo')
    .evaluateAll((tramos) => tramos.map((t) => t.getBoundingClientRect().height));
  expect(altos).toHaveLength(7);
  for (const alto of altos.slice(-2)) expect(alto / altos[0]!).toBeCloseTo(2, 2);
  for (const alto of altos.slice(0, -2)) expect(alto).toBe(altos[0]);
});

for (const ancho of [320, 375, 768, 1280]) {
  test(`con la letra al doble las secciones no se desbordan a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    await page.addStyleTag({ content: 'html { font-size: 32px }' });
    for (const resumen of await page.locator('#preguntas summary').all()) await resumen.click();
    const fuera = await page.evaluate(() => {
      const ancho = document.documentElement.clientWidth;
      // Texto por texto: una caja puede caber y su palabra más larga, no.
      return (
        [...document.querySelectorAll('main :is(h2, h3, p, a, summary, .precio)')]
          // En el carril, salirse por la derecha es desplazarse: ahí solo cuenta que cada caja contenga su texto.
          .filter(
            (el) =>
              el.scrollWidth > el.clientWidth + 1 ||
              (!el.closest('.carril') && el.getBoundingClientRect().right > ancho + 1),
          )
          .filter((el) => getComputedStyle(el).display !== 'inline')
          .map((el) => el.textContent)
      );
    });
    expect(fuera).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(ancho);
  });
}

for (const ancho of [320, 375, 768, 1280]) {
  test(`cada profundidad de curso se lee en un solo renglón (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('/es');
    const renglones = await page.locator('.curso-hondo').evaluateAll((lista) =>
      lista.map((p) => {
        // Solo la cifra con su unidad: «Hasta» va en su propio renglón.
        const rango = document.createRange();
        rango.setStartAfter(p.querySelector('span')!);
        rango.setEndAfter(p.lastChild!);
        return new Set(Array.from(rango.getClientRects(), (r) => Math.round(r.top))).size;
      }),
    );
    expect(renglones).toEqual([1, 1, 1]);
  });
}

test('a media transición no hay nada que leer: los tramos van vacíos', async ({ page }) => {
  await page.goto('/es');
  const tramos = page.locator('.tramo');
  await expect(tramos).toHaveCount(7);
  for (const tramo of await tramos.all()) await expect(tramo).toBeEmpty();
});

test('la actividad de cursos lleva a la lista de cursos', async ({ page }) => {
  await page.goto('/es');
  await page.locator('#experiencias').getByRole('link', { name: 'Ver los cursos', exact: true }).click();
  await expect(page).toHaveURL(/#cursos$/);
  await expect(page.getByRole('heading', { name: 'Aprende a bucear en Zihuatanejo' })).toBeInViewport();
});

for (const ancho of [320, 768]) {
  test(`con la letra al doble ningún nombre de actividad se sale de su columna (${ancho} px)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: ancho, height: 900 });
    for (const idioma of ['es', 'en']) {
      await page.goto(`/${idioma}`);
      await page.addStyleTag({ content: 'html { font-size: 32px }' });
      const fuera = await page
        .locator('#experiencias h3')
        .evaluateAll((lista) =>
          lista.filter((h) => h.scrollWidth > h.clientWidth + 1).map((h) => h.textContent),
        );
      expect(fuera, idioma).toEqual([]);
    }
  });
}
