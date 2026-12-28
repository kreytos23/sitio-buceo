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
