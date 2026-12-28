import { expect, test, type Page } from '@playwright/test';

/*
 * El recorrido de quien visita, de la superficie al fondo y de vuelta. Es la suite que también corre en
 * WebKit en CI: nada que dependa de un motor concreto.
 */

const textos = {
  es: {
    reproducir: /^Reproducir video/,
    enviar: 'Enviar mensaje',
    enviado: 'Mensaje enviado. La respuesta llegará a tu correo.',
    campos: ['Nombre', 'Correo electrónico', 'Mensaje'],
  },
  en: {
    reproducir: /^Play video/,
    enviar: 'Send message',
    enviado: 'Message sent. The reply will come to your email.',
    campos: ['Name', 'Email', 'Message'],
  },
} as const;

/** Errores, avisos y violaciones de la política de contenido: cualquiera cuenta. */
async function vigilar(page: Page) {
  const problemas: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problemas.push(m.text()));
  page.on('pageerror', (e) => problemas.push(e.message));
  await page.exposeFunction('violacion', (detalle: string) => problemas.push(detalle));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      void (window as unknown as { violacion: (d: string) => void }).violacion(
        `CSP ${e.violatedDirective}: ${e.blockedURI}`,
      );
    });
  });
  return problemas;
}

test('cada respuesta lleva sus cabeceras de seguridad', async ({ request }) => {
  for (const ruta of ['/es', '/en/privacidad', '/es/no-existe', '/og.jpg']) {
    const cabeceras = (await request.get(ruta)).headers();
    expect(cabeceras['x-content-type-options'], ruta).toBe('nosniff');
    expect(cabeceras['referrer-policy'], ruta).toBe('strict-origin-when-cross-origin');
    expect(cabeceras['permissions-policy'], ruta).toBe('camera=(), microphone=(), geolocation=()');
  }
  const csp = (await request.get('/es')).headers()['content-security-policy'];
  expect(csp?.split('; ')).toEqual([
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    'frame-src https://www.instagram.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ]);
});

for (const idioma of ['es', 'en'] as const) {
  const t = textos[idioma];

  test(`/${idioma}: se recorre entera, se ve un video y se envía el formulario sin un solo aviso`, async ({
    page,
    context,
  }) => {
    await context.route(/instagram\.com/, (ruta) =>
      ruta.fulfill({ contentType: 'text/html', body: '<p>reel simulado</p>' }),
    );
    const problemas = await vigilar(page);
    // El reloj fijo evita esperar de verdad la demora mínima del formulario.
    const inicio = new Date('2027-01-15T12:00:00Z').getTime();
    await page.clock.setFixedTime(inicio);
    await page.goto(`/${idioma}`);

    for (const seccion of await page.locator('main section').all()) await seccion.scrollIntoViewIfNeeded();
    await page.locator('#preguntas summary').first().click();
    await page.locator('label[for="lugar-zihuatanejo"]').click();
    await page.locator('label[for="lugar-todos"]').click();

    const ficha = page.locator('#galeria .carril li').first();
    await ficha.getByRole('button', { name: t.reproducir }).click();
    await expect(page.frameLocator('#galeria iframe').getByText('reel simulado')).toBeVisible();

    const formulario = page.locator('#contacto form');
    // Hasta que hidrata, el formulario no es el de React.
    await expect(formulario).toHaveAttribute('novalidate', '');
    const [nombre, correo, mensaje] = t.campos.map((c) => formulario.getByLabel(c, { exact: true }));
    await nombre!.fill('Ana Pérez');
    await correo!.fill('ana@example.com');
    await mensaje!.fill(`recorrido-${idioma}`);
    await page.clock.setFixedTime(inicio + 10_000);
    await formulario.getByRole('button', { name: t.enviar }).click();
    await expect(formulario.getByRole('status')).toHaveText(t.enviado);

    await page.locator('.profundimetro summary').click();
    await page.locator('.profundimetro a[href="#superficie"]').click();
    await page.waitForLoadState('networkidle');
    expect(problemas).toEqual([]);
  });

  test(`/${idioma}/privacidad: sin avisos`, async ({ page }) => {
    const problemas = await vigilar(page);
    await page.goto(`/${idioma}/privacidad`);
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(problemas).toEqual([]);
  });
}

/** Abre o cierra una pregunta y anota el alto de la sección en cada cuadro, hasta medio segundo quieta. */
const alternar = (page: Page, pregunta: string) =>
  page.locator('#preguntas details', { hasText: pregunta }).evaluate(async (details) => {
    // La sección y no la pregunta: un margen que se sale de ella también empuja lo de abajo.
    const seccion = details.closest('section')!;
    const altos = [seccion.getBoundingClientRect().height];
    // Lento a propósito: con la máquina cargada también quedan cuadros intermedios.
    details.closest<HTMLElement>('.dudas')!.style.setProperty('--abrir', '1500ms linear');
    details.querySelector('summary')!.click();
    let quieta = performance.now();
    while (performance.now() - quieta < 500) {
      await new Promise(requestAnimationFrame);
      const alto = seccion.getBoundingClientRect().height;
      if (alto !== altos.at(-1)) quieta = performance.now();
      altos.push(alto);
    }
    return altos;
  });

// Una con enlace a su fuente y otra sin él: terminan distinto y ninguna debe dar un salto.
for (const pregunta of ['¿Tengo que saber nadar?', '¿Es seguro que voy a ver ballenas?']) {
  test(`la respuesta se despliega y se recoge poco a poco: ${pregunta}`, async ({ page }) => {
    await page.goto('/es');
    const abrir = await alternar(page, pregunta);
    const cerrada = abrir[0]!;
    const abierta = abrir.at(-1)!;
    expect(abierta).toBeGreaterThan(cerrada + 20);
    expect(abrir).toEqual(abrir.toSorted((a, b) => a - b));
    expect(new Set(abrir).size).toBeGreaterThan(5);
    // Al terminar no brinca: el último cambio es del tamaño de los demás.
    const pasos = [...new Set(abrir)].map((alto, i, lista) => alto - (lista[i - 1] ?? alto));
    expect(pasos.at(-1)).toBeLessThanOrEqual(Math.max(...pasos.slice(0, -1)) + 1);

    const cerrar = await alternar(page, pregunta);
    expect(cerrar).toEqual(cerrar.toSorted((a, b) => b - a));
    expect(new Set(cerrar).size).toBeGreaterThan(5);
    expect(cerrar.at(-1)).toBeCloseTo(cerrada, 0);
    // Cerrada no queda al alcance del teclado ni del lector de pantalla.
    await expect(
      page.locator('#preguntas details', { hasText: pregunta }).getByRole('paragraph'),
    ).toBeHidden();
  });
}

test('con menos movimiento la respuesta aparece sin transición', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es');
  expect(new Set(await alternar(page, '¿Tengo que saber nadar?')).size).toBe(2);
});
