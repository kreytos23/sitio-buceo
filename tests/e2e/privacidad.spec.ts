import { expect, test } from '@playwright/test';
import { marca } from '@/contenido/marca';

const casos = {
  es: {
    simplificado:
      'David Hernández, con domicilio en Adelitas 27, Col. La Madera, Zihuatanejo de Azueta, Guerrero, usa tu nombre, correo, teléfono y mensaje solo para responderte. No los usa para publicidad ni los vende. Para limitar su uso, escríbele por WhatsApp.',
    completo: 'Consulta el aviso de privacidad completo.',
    enlace: 'Aviso de privacidad',
    enviar: 'Enviar mensaje',
    apartados: [
      'Quién responde por tus datos',
      'Qué datos se recaban',
      'Para qué se usan',
      'Quién los recibe',
      'Cuánto tiempo se guardan',
      'Cómo ejercer tus derechos',
      'A qué autoridad acudir',
      'Videos, cookies y analítica',
      'Cambios a este aviso',
    ],
    hechos: [
      'Última actualización: 31 de diciembre de 2026.',
      'con domicilio en Adelitas 27, Col. La Madera, Zihuatanejo de Azueta, Guerrero',
      'no incluyas información médica',
      'Resend',
      'Vercel',
      'fuera de México',
      'El sitio no guarda copia',
      'Resend conserva el mensaje 30 días',
      'acceso, rectificación, cancelación y oposición',
      'revocar tu consentimiento',
      'un documento que acredite tu identidad',
      'en un máximo de 20 días',
      'en los 15 días siguientes',
      'No tiene costo',
      'Secretaría Anticorrupción y Buen Gobierno',
      'Instagram recibe datos de tu visita solo si reproduces',
      'no usa cookies propias ni analítica',
      'Si cierras el aviso de temporada, tu navegador lo recuerda',
    ],
    volver: 'Volver a la portada',
    whatsapp: 'Escribir a David por WhatsApp',
    otro: ['English', '/en'],
  },
  en: {
    simplificado:
      'David Hernández, located in Adelitas 27, Col. La Madera, Zihuatanejo de Azueta, Guerrero, uses your name, email, phone and message only to reply to you. They are not used for advertising or sold. To limit their use, message him on WhatsApp.',
    completo: 'Read the full privacy notice.',
    enlace: 'Privacy notice',
    enviar: 'Send message',
    apartados: [
      'Who is responsible for your data',
      'What data is collected',
      'What it is used for',
      'Who receives it',
      'How long it is kept',
      'How to exercise your rights',
      'Which authority to contact',
      'Videos, cookies and analytics',
      'Changes to this notice',
    ],
    hechos: [
      'Last updated: December 31, 2026.',
      'located in Adelitas 27, Col. La Madera, Zihuatanejo de Azueta, Guerrero',
      'leave out medical information',
      'Resend',
      'Vercel',
      'outside Mexico',
      'The site does not keep a copy',
      'Resend stores the message for 30 days',
      'access, rectification, cancellation and objection',
      'withdraw your consent',
      'a document that proves your identity',
      'within 20 days',
      'within the following 15 days',
      'It is free',
      'Secretaría Anticorrupción y Buen Gobierno',
      'Instagram receives data about your visit only if you play',
      'no cookies of its own and no analytics',
      'If you close the season notice, your browser remembers it',
    ],
    volver: 'Back to the home page',
    whatsapp: 'Message David on WhatsApp',
    otro: ['Español', '/es'],
  },
} as const;

for (const idioma of ['es', 'en'] as const) {
  const caso = casos[idioma];

  test(`/${idioma}: el aviso simplificado se lee antes de enviar y lleva al completo`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const formulario = page.locator('#contacto form');
    const aviso = formulario.locator('.aviso-corto');
    await expect(aviso.locator('p')).toHaveText(caso.simplificado);
    const completo = aviso.getByRole('link', { name: caso.completo });
    await expect(completo).toHaveAttribute('href', `/${idioma}/privacidad`);
    const boton = formulario.getByRole('button', { name: caso.enviar });
    const [a, b] = [(await aviso.boundingBox())!, (await boton.boundingBox())!];
    // Justo encima del botón, sin nada en medio.
    expect(b.y - (a.y + a.height)).toBeGreaterThanOrEqual(0);
    expect(b.y - (a.y + a.height)).toBeLessThan(40);
    await completo.click();
    await expect(page).toHaveURL(`/${idioma}/privacidad`);
  });

  test(`/${idioma}/privacidad: dice lo que pide la ley`, async ({ page }) => {
    await page.goto(`/${idioma}/privacidad`);
    await expect(page.locator('html')).toHaveAttribute('lang', idioma);
    await expect(page).toHaveTitle(`${caso.enlace} | David Hernández`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(caso.enlace);
    await expect(page.getByRole('heading', { level: 2 })).toHaveText([...caso.apartados]);
    const texto = page.locator('main');
    for (const hecho of caso.hechos) await expect(texto).toContainText(hecho);
    const whatsapp = texto.getByRole('link', { name: caso.whatsapp });
    await expect(whatsapp).toHaveAttribute(
      'href',
      new RegExp(`^https://wa\\.me/${marca.telefono.valor.slice(1)}\\?text=`),
    );
    await expect(texto.getByRole('link', { name: caso.volver })).toHaveAttribute('href', `/${idioma}`);
  });

  test(`/${idioma}/privacidad: el idioma lleva a la misma página`, async ({ page }) => {
    await page.goto(`/${idioma}/privacidad`);
    const [nombre, ruta] = caso.otro;
    await page.getByRole('banner').getByRole('link', { name: nombre }).click();
    await expect(page).toHaveURL(`${ruta}/privacidad`);
  });

  test(`/${idioma}: el pie enlaza a las redes, al aviso y al otro idioma`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const pie = page.locator('#contacto footer');
    await expect(pie).toContainText(marca.persona);
    const [nombre, ruta] = caso.otro;
    for (const [enlace, href] of [
      ['Instagram', marca.instagram.valor],
      ['TikTok', marca.tiktok.valor],
      ['Google', marca.google.valor],
      [caso.enlace, `/${idioma}/privacidad`],
      [nombre, `${ruta}#contacto`],
    ] as const)
      await expect(pie.getByRole('link', { name: enlace, exact: true })).toHaveAttribute('href', href);
  });
}

for (const [width, height] of [
  [320, 568],
  [375, 812],
  [768, 1024],
  [1280, 800],
  [1920, 1080],
] as const) {
  test(`al final de la página el profundímetro no tapa el pie ni el botón (${width}×${height})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/es');
    await page.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }));
    const tapados = await page.evaluate(() => {
      const aparato = document.querySelector('.profundimetro')!.getBoundingClientRect();
      return [...document.querySelectorAll('#contacto footer :is(a, p)')]
        .filter((el) => {
          const a = el.getBoundingClientRect();
          return a.right > aparato.left && a.left < aparato.right && a.bottom > aparato.top;
        })
        .map((el) => el.textContent);
    });
    expect(tapados).toEqual([]);
    // El botón de enviar, llevado abajo del todo, queda por encima de la franja del aparato.
    const libre = await page.locator('#contacto button[type="submit"]').evaluate((boton) => {
      boton.scrollIntoView({ block: 'end', behavior: 'instant' });
      const [a, b] = [boton, document.querySelector('.profundimetro')!].map((el) =>
        el.getBoundingClientRect(),
      );
      return a!.right <= b!.left || a!.bottom <= b!.top;
    });
    expect(libre).toBe(true);
  });
}

for (const idioma of ['es', 'en']) {
  test(`/${idioma}/privacidad no se desborda a 320 px, ni con la letra al doble`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`/${idioma}/privacidad`);
    for (const letra of [16, 32]) {
      await page.addStyleTag({ content: `html { font-size: ${letra}px }` });
      const fuera = await page.evaluate(() =>
        [...document.querySelectorAll('main :is(h1, h2, p, li, a)')]
          .filter((el) => getComputedStyle(el).display !== 'inline')
          .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > 321)
          .map((el) => el.textContent),
      );
      expect(fuera).toEqual([]);
    }
  });
}
