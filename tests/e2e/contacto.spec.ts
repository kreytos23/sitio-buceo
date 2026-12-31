import { expect, test, type Page } from '@playwright/test';
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { marca } from '@/contenido/marca';
import { contraste } from '../unit/contraste';

const textos = {
  es: {
    titulo: 'Cuéntale a David qué quieres hacer',
    campos: ['Nombre', 'Correo electrónico', 'Teléfono (opcional)', '¿Qué te interesa?', 'Mensaje'],
    faltas: [
      'Escribe tu nombre.',
      'Escribe un correo completo, como nombre@ejemplo.com.',
      'Escribe tu mensaje.',
    ],
    telefono: 'Usa solo números, espacios, paréntesis, guiones y el signo +.',
    largo: 'Es demasiado largo: el máximo es de 2000 caracteres.',
    enviar: 'Enviar mensaje',
    enviando: 'Enviando…',
    enviado: 'Mensaje enviado. La respuesta llegará a tu correo.',
    fallo: 'No se pudo enviar. Tu mensaje sigue aquí: inténtalo de nuevo o mándalo por WhatsApp.',
    continuar: 'Mandarlo por WhatsApp',
    whatsapp: 'Reserva por WhatsApp',
    intereses: [
      'Buceo sin certificación',
      'Cursos de certificación',
      'Avistamiento de ballenas',
      'Safari marino',
      'Apnea (freediving)',
      'Todavía no lo sé',
    ],
    nose: 'Todavía no lo sé',
  },
  en: {
    titulo: "Tell David what you'd like to do",
    campos: ['Name', 'Email', 'Phone (optional)', 'What are you interested in?', 'Message'],
    faltas: ['Enter your name.', 'Enter a full email address, like name@example.com.', 'Enter your message.'],
    telefono: 'Use only numbers, spaces, parentheses, hyphens and the + sign.',
    largo: 'This is too long: the maximum is 2000 characters.',
    enviar: 'Send message',
    enviando: 'Sending…',
    enviado: 'Message sent. The reply will come to your email.',
    fallo: 'It could not be sent. Your message is still here: try again or send it on WhatsApp.',
    continuar: 'Send it on WhatsApp',
    whatsapp: 'Book on WhatsApp',
    intereses: [
      'Discover Scuba Diving',
      'Certification courses',
      'Whale watching',
      'Ocean safari',
      'Freediving',
      "I'm not sure yet",
    ],
    nose: "I'm not sure yet",
  },
} as const;

type Idioma = keyof typeof textos;

/** Lo que recibió el Resend falso con esta marca. */
function enviados(sello: string) {
  const registro = 'node_modules/.cache/resend-falso.jsonl';
  if (!existsSync(registro)) return [];
  return readFileSync(registro, 'utf8')
    .split('\n')
    .filter((linea) => linea.includes(sello))
    .map((linea) => JSON.parse(linea) as { to: string[]; reply_to: string; subject: string; text: string });
}

/** Cada prueba busca lo suyo en un registro que comparten todas. */
const sello = () => `prueba-${test.info().project.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`;

const formulario = (page: Page) => page.locator('#contacto form');

const campos = (page: Page, idioma: Idioma = 'es') => {
  const [nombre, correo, telefono, interes, mensaje] = textos[idioma].campos.map((etiqueta) =>
    formulario(page).getByLabel(etiqueta, { exact: true }),
  );
  return { nombre: nombre!, correo: correo!, telefono: telefono!, interes: interes!, mensaje: mensaje! };
};

async function llenar(page: Page, mensaje: string, idioma: Idioma = 'es') {
  const c = campos(page, idioma);
  await c.nombre.fill('Ana Pérez');
  await c.correo.fill('ana@example.com');
  await c.mensaje.fill(mensaje);
}

const INICIO = new Date('2027-01-15T12:00:00Z').getTime();

/** El reloj queda fijo: la demora medida es la que cada prueba diga, sin esperar de verdad. */
async function abrir(page: Page, idioma: Idioma = 'es') {
  await page.clock.setFixedTime(INICIO);
  await page.goto(`/${idioma}`);
  // Hasta que hidrata, el formulario valida con lo propio del navegador.
  await expect(formulario(page)).toHaveAttribute('novalidate', '');
}

const pasanSegundos = (page: Page, segundos = 10) => page.clock.setFixedTime(INICIO + segundos * 1000);

const enviar = (page: Page, idioma: Idioma = 'es') =>
  formulario(page).getByRole('button', { name: textos[idioma].enviar }).click();

async function mensajeDeWhatsApp(page: Page, nombre: string) {
  const href = await page.locator('#contacto').getByRole('link', { name: nombre }).getAttribute('href');
  const url = new URL(href ?? '');
  expect(url.origin + url.pathname).toBe(`https://wa.me/${marca.telefono.valor.slice(1)}`);
  return url.searchParams.get('text');
}

for (const idioma of ['es', 'en'] as const) {
  const t = textos[idioma];

  test(`/${idioma}: cada error aparece bajo su campo y el foco va al primero`, async ({ page }) => {
    await abrir(page, idioma);
    const c = campos(page, idioma);
    await enviar(page, idioma);
    await expect(c.nombre).toBeFocused();
    for (const [campo, texto] of [
      [c.nombre, t.faltas[0]],
      [c.correo, t.faltas[1]],
      [c.mensaje, t.faltas[2]],
    ] as const) {
      await expect(campo).toHaveAttribute('aria-invalid', 'true');
      await expect(campo).toHaveAccessibleDescription(new RegExp(texto.replace(/[.+]/g, '\\$&')));
      await expect(formulario(page).getByText(texto, { exact: true })).toBeVisible();
    }
    await expect(c.telefono).not.toHaveAttribute('aria-invalid');
    await expect(c.interes).not.toHaveAttribute('aria-invalid');

    await llenar(page, 'a'.repeat(2001), idioma);
    await c.telefono.fill('mi cel');
    await enviar(page, idioma);
    await expect(c.telefono).toBeFocused();
    await expect(c.telefono).toHaveAccessibleDescription(t.telefono);
    await expect(c.mensaje).toHaveAccessibleDescription(new RegExp(t.largo.replace('.', '\\.')));
    await expect(c.nombre).not.toHaveAttribute('aria-invalid');
  });

  test(`/${idioma}: se envía una vez, lo dice y deja el formulario limpio`, async ({ page }) => {
    const marcaPrueba = sello();
    await abrir(page, idioma);
    await llenar(page, marcaPrueba, idioma);
    await expect(campos(page, idioma).interes.locator('option')).toHaveText(t.intereses);
    await expect(campos(page, idioma).interes.locator('option:checked')).toHaveText(t.nose);
    await campos(page, idioma).interes.selectOption('safari');
    await pasanSegundos(page);
    await enviar(page, idioma);
    const aviso = formulario(page).getByRole('status');
    await expect(aviso).toHaveText(t.enviado);
    await expect(aviso).toBeFocused();
    await expect(aviso).toBeInViewport();
    await expect(campos(page, idioma).mensaje).toHaveValue('');
    expect(enviados(marcaPrueba)).toEqual([
      expect.objectContaining({
        to: ['destino@example.com'],
        reply_to: 'ana@example.com',
        subject: 'Mensaje desde la página: Safari marino',
      }),
    ]);
  });
}

async function esperarFallo(page: Page, mensaje: string) {
  const t = textos.es;
  const aviso = formulario(page).getByRole('alert');
  await expect(aviso).toContainText(t.fallo);
  await expect(aviso).toBeFocused();
  const c = campos(page);
  await expect(c.nombre).toHaveValue('Ana Pérez');
  await expect(c.correo).toHaveValue('ana@example.com');
  await expect(c.mensaje).toHaveValue(mensaje);
  await expect(c.interes).toHaveValue('apnea');
  expect(await mensajeDeWhatsApp(page, t.continuar)).toBe(mensaje);
}

test('si el proveedor falla, conserva lo escrito y ofrece mandarlo por WhatsApp', async ({ page }) => {
  const mensaje = `FALLA-PROVEEDOR ${sello()}\nSomos dos & vamos en marzo.`;
  await abrir(page);
  await llenar(page, mensaje);
  await campos(page).interes.selectOption('apnea');
  await pasanSegundos(page);
  await enviar(page);
  await esperarFallo(page, mensaje);
  // Si se corrige el mensaje, WhatsApp se lleva la versión nueva.
  await campos(page).mensaje.fill('Otra cosa');
  expect(await mensajeDeWhatsApp(page, textos.es.continuar)).toBe('Otra cosa');
});

test('sin red pasa lo mismo: nada se pierde', async ({ page, context }) => {
  const mensaje = `Sin red ${sello()}`;
  await abrir(page);
  await llenar(page, mensaje);
  await campos(page).interes.selectOption('apnea');
  await pasanSegundos(page);
  await context.setOffline(true);
  await enviar(page);
  await esperarFallo(page, mensaje);
});

test('con el campo trampa lleno no llama al proveedor', async ({ page }) => {
  const marcaPrueba = sello();
  await abrir(page);
  await llenar(page, marcaPrueba);
  await page.locator('input[name="campo_extra"]').evaluate((el: HTMLInputElement) => (el.value = 'x'));
  await pasanSegundos(page);
  await enviar(page);
  await expect(formulario(page).getByRole('alert')).toContainText(textos.es.fallo);
  expect(enviados(marcaPrueba)).toEqual([]);
});

test('un envío inmediato no llama al proveedor', async ({ page }) => {
  const marcaPrueba = sello();
  await abrir(page);
  await llenar(page, marcaPrueba);
  await pasanSegundos(page, 2);
  await enviar(page);
  await expect(formulario(page).getByRole('alert')).toContainText(textos.es.fallo);
  await expect(campos(page).mensaje).toHaveValue(marcaPrueba);
  expect(enviados(marcaPrueba)).toEqual([]);
});

test('el campo trampa no lo ve ni lo alcanza una persona', async ({ page }) => {
  await abrir(page);
  const trampa = page.locator('input[name="campo_extra"]');
  await expect(trampa).toBeHidden();
  await expect(trampa).toHaveAttribute('tabindex', '-1');
  await expect(trampa).toHaveAttribute('autocomplete', 'off');
});

test('mientras envía el botón lo dice y un doble clic manda un solo correo', async ({ page }) => {
  const marcaPrueba = sello();
  await abrir(page);
  await llenar(page, `CON-DEMORA ${marcaPrueba}`);
  await pasanSegundos(page);
  const boton = formulario(page).locator('button[type="submit"]');
  const quieto = await boton.boundingBox();
  await boton.dblclick();
  await expect(boton).toHaveText(textos.es.enviando);
  await expect(boton).toBeDisabled();
  expect((await boton.boundingBox())!.width).toBe(quieto!.width);
  await expect(formulario(page).getByRole('status')).toHaveText(textos.es.enviado);
  await expect(boton).toBeEnabled();
  expect(enviados(marcaPrueba)).toHaveLength(1);
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('se envía y se ve el resultado', async ({ page }) => {
    const marcaPrueba = sello();
    await page.goto('/es');
    await llenar(page, marcaPrueba);
    await enviar(page);
    await expect(formulario(page).getByRole('status')).toHaveText(textos.es.enviado);
    await expect(formulario(page).getByRole('status')).toBeInViewport();
    expect(enviados(marcaPrueba)).toHaveLength(1);
  });

  test('los errores del servidor salen junto a su campo sin perder lo escrito', async ({ page }) => {
    await page.goto('/es');
    await llenar(page, 'Hola');
    await campos(page).telefono.fill('mi cel');
    await campos(page).interes.selectOption('apnea');
    await enviar(page);
    await expect(campos(page).telefono).toHaveAccessibleDescription(textos.es.telefono);
    await expect(campos(page).telefono).toBeFocused();
    await expect(campos(page).telefono).toBeInViewport();
    await expect(campos(page).telefono).toHaveValue('mi cel');
    await expect(campos(page).mensaje).toHaveValue('Hola');
    await expect(campos(page).interes).toHaveValue('apnea');
  });

  test('si el proveedor falla, el texto sigue y WhatsApp lo lleva', async ({ page }) => {
    const mensaje = `FALLA-PROVEEDOR ${sello()}`;
    await page.goto('/es');
    await llenar(page, mensaje);
    await campos(page).interes.selectOption('apnea');
    await enviar(page);
    await expect(formulario(page).getByRole('alert')).toContainText(textos.es.fallo);
    await expect(campos(page).mensaje).toHaveValue(mensaje);
    expect(await mensajeDeWhatsApp(page, textos.es.continuar)).toBe(mensaje);
  });

  test('un cuerpo de más de 20 kB no se procesa', async ({ page }) => {
    const marcaPrueba = sello();
    await page.goto('/es');
    await llenar(page, `${marcaPrueba} ${'a'.repeat(30_000)}`);
    const respuesta = page.waitForResponse((r) => r.request().method() === 'POST');
    await enviar(page);
    // Si llegara a la acción, respondería 200 con el aviso de que es largo.
    expect((await respuesta).status()).toBeGreaterThanOrEqual(400);
    expect(enviados(marcaPrueba)).toEqual([]);
  });

  test('un envío desde otro sitio se rechaza', async ({ page, baseURL }) => {
    await page.goto('/es');
    const ocultos = await formulario(page)
      .locator('input[type="hidden"]')
      .evaluateAll((lista) => (lista as HTMLInputElement[]).map((i) => [i.name, i.value] as const));
    const mandar = async (origin: string) => {
      const marcaPrueba = sello();
      await page.request.post('/es', {
        headers: { origin },
        multipart: {
          ...Object.fromEntries(ocultos),
          nombre: 'Ana',
          correo: 'ana@example.com',
          interes: 'nose',
          mensaje: marcaPrueba,
        },
      });
      return enviados(marcaPrueba).length;
    };
    expect(await mandar('https://otro.example')).toBe(0);
    // El control: la misma petición, desde el propio sitio, sí llega.
    expect(await mandar(new URL(baseURL!).origin)).toBe(1);
  });
});

test('nada de los secretos llega al navegador', () => {
  const archivos = globSync('.next/static/**/*').filter((ruta) => statSync(ruta).isFile());
  expect(archivos.length).toBeGreaterThan(0);
  const secretos = ['RESEND_API_KEY', 'CONTACTO_DESTINO', 're_inventada', 'destino@example.com', 'resend'];
  const culpables = archivos.filter((ruta) => {
    const contenido = readFileSync(ruta, 'utf8');
    return secretos.some((secreto) => contenido.includes(secreto));
  });
  expect(culpables).toEqual([]);
});

for (const idioma of ['es', 'en'] as const) {
  const t = textos[idioma];

  test(`/${idioma}: WhatsApp es el camino principal y el formulario el segundo`, async ({ page }) => {
    await page.goto(`/${idioma}`);
    const seccion = page.locator('#contacto');
    await expect(seccion.getByRole('heading', { level: 2 })).toHaveText(t.titulo);
    expect(await mensajeDeWhatsApp(page, t.whatsapp)).toBeTruthy();
    const coral = 'rgb(200, 50, 26)';
    const principal = seccion.getByRole('link', { name: t.whatsapp });
    await expect(principal).toHaveCSS('background-color', coral);
    const boton = seccion.getByRole('button', { name: t.enviar });
    await expect(boton).not.toHaveCSS('background-color', coral);
    const [a, b] = [(await principal.boundingBox())!, (await boton.boundingBox())!];
    expect(a.height).toBeGreaterThan(b.height);
  });
}

test('los campos se escriben cómodo en un celular', async ({ page }) => {
  await page.goto('/es');
  const c = campos(page);
  for (const [campo, atributos] of [
    [c.nombre, { autocomplete: 'name' }],
    [c.correo, { autocomplete: 'email', inputmode: 'email', type: 'email' }],
    [c.telefono, { autocomplete: 'tel', inputmode: 'tel', type: 'tel' }],
  ] as const)
    for (const [nombre, valor] of Object.entries(atributos))
      await expect(campo).toHaveAttribute(nombre, valor);
  for (const campo of Object.values(c)) {
    // Con menos de 16 px, Safari hace zoom al enfocar.
    expect(parseFloat(await campo.evaluate((el) => getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(
      16,
    );
    expect((await campo.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});

test('bordes y errores contrastan sobre el fondo claro', async ({ page }) => {
  await abrir(page);
  await enviar(page);
  const hex = (rgb: string) =>
    `#${rgb
      .match(/\d+/g)!
      .slice(0, 3)
      .map((n) => Number(n).toString(16).padStart(2, '0'))
      .join('')}`;
  const color = (selector: string, propiedad: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), propiedad);
  const error = hex(await color('#contacto .error', 'color'));
  const bordeMalo = hex(await color('#contacto [aria-invalid="true"]', 'border-top-color'));
  const borde = hex(await color('#contacto select', 'border-top-color'));
  // Los dos extremos del degradado de la superficie, y el relleno del campo.
  for (const fondo of ['#C9F2F1', '#9BE0E4']) {
    expect(contraste(error, fondo)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(bordeMalo, fondo)).toBeGreaterThanOrEqual(3);
    expect(contraste(borde, fondo)).toBeGreaterThanOrEqual(3);
  }
});

for (const [width, height] of [
  [375, 568],
  [375, 812],
  [1280, 800],
  [1920, 1080],
] as const) {
  test(`el aviso de fallo queda entero a la vista, libre del profundímetro (${width}×${height})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await abrir(page);
    await llenar(page, `FALLA-PROVEEDOR ${sello()}`);
    await pasanSegundos(page);
    // El peor caso: se envía con el botón pegado al borde de abajo.
    const boton = formulario(page).getByRole('button', { name: textos.es.enviar });
    await boton.evaluate((el) => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
    await boton.press('Enter');
    const aviso = formulario(page).getByRole('alert');
    await expect(aviso).toBeFocused();
    await expect(aviso).toBeInViewport({ ratio: 1 });
    const libre = await aviso.evaluate((el) => {
      const a = el.getBoundingClientRect();
      const b = document.querySelector('.profundimetro')!.getBoundingClientRect();
      return a.right <= b.left || a.bottom <= b.top;
    });
    expect(libre).toBe(true);
  });
}
