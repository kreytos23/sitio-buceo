import { createHash } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { enviarContacto } from '@/contacto/accion';

const persona = {
  nombre: 'Ana Pérez',
  correo: 'ana@example.com',
  telefono: '+52 55 1234 5678',
  interes: 'safari',
  mensaje: 'Somos <b>dos</b> y vamos en marzo.',
};

const formulario = (cambios: Record<string, string> = {}) => {
  const datos = new FormData();
  for (const [clave, valor] of Object.entries({ ...persona, ...cambios })) datos.set(clave, valor);
  return datos;
};

const enviar = (cambios?: Record<string, string>) => enviarContacto(null, formulario(cambios));

/** Ninguna prueba sale a la red: `fetch` es siempre este. */
const red = vi.fn<typeof fetch>();
const registro = vi.fn();

const peticion = (i = 0) => {
  const [url, opciones] = red.mock.calls[i]!;
  const cabeceras = new Headers(opciones!.headers);
  return { url, opciones: opciones!, cabeceras, cuerpo: JSON.parse(String(opciones!.body)) };
};

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 're_inventada');
  vi.stubEnv('CONTACTO_DESTINO', 'destino@example.com');
  red.mockReset().mockImplementation(async () => Response.json({ id: '1' }));
  vi.stubGlobal('fetch', red);
  registro.mockReset();
  for (const metodo of ['log', 'info', 'warn', 'error', 'debug'] as const)
    vi.spyOn(console, metodo).mockImplementation(registro);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it('envía a un destinatario fijo, responde al visitante y va en texto plano', async () => {
  expect(await enviar({ to: 'otro@example.com', destino: 'otro@example.com' })).toEqual({
    estado: 'enviado',
  });
  expect(red).toHaveBeenCalledTimes(1);
  const { url, opciones, cabeceras, cuerpo } = peticion();
  expect(url).toBe('https://api.resend.com/emails');
  expect(opciones.method).toBe('POST');
  expect(cabeceras.get('authorization')).toBe('Bearer re_inventada');
  expect(cabeceras.get('content-type')).toBe('application/json');
  // Ni `cc`, ni `bcc`, ni `html`: jamás sale copia al visitante.
  expect(cuerpo).toEqual({
    from: 'onboarding@resend.dev',
    to: ['destino@example.com'],
    reply_to: 'ana@example.com',
    subject: 'Mensaje desde la página: Safari marino',
    text: [
      'Nombre: Ana Pérez',
      'Correo: ana@example.com',
      'Teléfono: +52 55 1234 5678',
      'Le interesa: Safari marino',
      '',
      'Somos <b>dos</b> y vamos en marzo.',
    ].join('\n'),
  });
});

it('sin teléfono y sin saber qué quiere, lo dice así', async () => {
  await enviar({ telefono: '', interes: 'nose' });
  const { cuerpo } = peticion();
  expect(cuerpo.subject).toBe('Mensaje desde la página: Todavía no lo sé');
  expect(cuerpo.text).toContain('Teléfono: sin teléfono\nLe interesa: Todavía no lo sé\n');
});

it('la clave de idempotencia es el SHA-256 del contenido: igual si se repite, distinta si cambia', async () => {
  await enviar();
  await enviar();
  await enviar({ mensaje: 'Otra cosa.' });
  const claves = [0, 1, 2].map((i) => peticion(i).cabeceras.get('idempotency-key'));
  const cuerpo = String(peticion(0).opciones.body);
  expect(claves[0]).toBe(createHash('sha256').update(cuerpo).digest('hex'));
  expect(claves[1]).toBe(claves[0]);
  expect(claves[2]).not.toBe(claves[0]);
});

it('lo inválido no se envía y devuelve lo escrito para no perderlo', async () => {
  const r = await enviar({ correo: 'ana', mensaje: '' });
  expect(r).toEqual({
    estado: 'invalido',
    errores: { correo: 'formato', mensaje: 'falta' },
    valores: { ...persona, correo: 'ana', mensaje: '' },
  });
  expect(red).not.toHaveBeenCalled();
});

it('un nombre con salto de línea no llega al correo', async () => {
  expect((await enviar({ nombre: 'Ana\r\nBcc: x@example.com' })).estado).toBe('invalido');
  expect(red).not.toHaveBeenCalled();
});

it.each<[string, Record<string, string>]>([
  ['el campo trampa lleno', { campo_extra: 'http://spam.example' }],
  ['un envío antes de 3 s', { demora: '2999' }],
  ['una demora ilegible', { demora: 'x' }],
  ['una demora vacía', { demora: '' }],
])('con %s responde como un fallo y no llama al proveedor', async (_, cambios) => {
  expect(await enviar(cambios)).toEqual({ estado: 'fallo', valores: persona });
  expect(red).not.toHaveBeenCalled();
});

it.each<[string, Record<string, string>]>([
  ['a los 3 s', { demora: '3000' }],
  // Sin JavaScript no hay cómo medir en una página estática: no se le cierra la puerta a la persona.
  ['sin medida de tiempo', {}],
  ['con la trampa vacía', { campo_extra: '' }],
])('%s sí se envía', async (_, cambios) => {
  expect(await enviar(cambios)).toEqual({ estado: 'enviado' });
  expect(red).toHaveBeenCalledTimes(1);
});

describe('cuando algo falla', () => {
  const personales = Object.values(persona).filter((v) => v !== 'safari');

  /** Devuelve lo registrado, ya comprobado que no lleva nada de la persona ni la clave. */
  const fallaLimpio = async () => {
    expect(await enviar()).toEqual({ estado: 'fallo', valores: persona });
    const dicho = registro.mock.calls.map((c) => c.map(String).join(' ')).join('\n');
    for (const secreto of [...personales, 're_inventada', 'destino@example.com', 'RESPUESTA'])
      expect(dicho).not.toContain(secreto);
    return dicho;
  };

  it.each(['RESEND_API_KEY', 'CONTACTO_DESTINO'])('sin %s no llama a nadie', async (variable) => {
    vi.stubEnv(variable, '');
    expect(await fallaLimpio()).toBe('contacto: falta configurar el envío');
    expect(red).not.toHaveBeenCalled();
  });

  it.each([429, 500])('con un %i solo registra el código', async (status) => {
    red.mockImplementation(async () => new Response(`RESPUESTA ${persona.correo}`, { status }));
    expect(await fallaLimpio()).toBe(`contacto: Resend respondió ${status}`);
  });

  it('con un error de red solo registra su nombre', async () => {
    red.mockRejectedValue(new TypeError(`RESPUESTA ${persona.correo}`));
    expect(await fallaLimpio()).toBe('contacto: no se pudo enviar TypeError');
  });

  it('deja de esperar a los 8 s', async () => {
    const vencida = new DOMException('RESPUESTA', 'TimeoutError');
    const limite = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(AbortSignal.abort(vencida));
    red.mockImplementation(async (_, opciones) => {
      opciones!.signal!.throwIfAborted();
      return Response.json({});
    });
    expect(await fallaLimpio()).toBe('contacto: no se pudo enviar TimeoutError');
    expect(limite).toHaveBeenCalledWith(8000);
  });
});

// Quien arma la petición a mano puede mandar un objeto cuyo `get` sea la propia acción: con unas
// pocas anidadas, una sola petición bloquea el servidor o multiplica los envíos.
it('solo acepta un formulario de verdad, y no toca nada de lo demás', async () => {
  const get = vi.fn(() => 'x');
  for (const falso of [{ get }, new Map(Object.entries(persona)), null, 'texto'])
    await expect(enviarContacto(null, falso as never)).rejects.toThrow('petición inválida');
  expect(get).not.toHaveBeenCalled();
  expect(red).not.toHaveBeenCalled();
});

it('un interés en cursos llega con su nombre en el asunto', async () => {
  expect(await enviar({ interes: 'cursos' })).toEqual({ estado: 'enviado' });
  expect(peticion().cuerpo.subject).toBe('Mensaje desde la página: Cursos de certificación');
});
