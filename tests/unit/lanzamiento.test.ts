import { spawnSync } from 'node:child_process';
import { afterEach, expect, it, vi } from 'vitest';
import { erroresDeLanzamiento, esPublico, sinConfirmar } from '@/dominio/lanzamiento';

const contenido = {
  marca: { negocio: { valor: 'X', estado: 'pendiente' }, telefono: { valor: '1', estado: 'confirmado' } },
  cursos: [
    { id: 'a', estado: 'confirmado', precio: { valor: 10, estado: 'ejemplo' } },
    { id: 'b', estado: 'pendiente' },
  ],
  vacio: null,
  mezcla: ['texto', null, { estado: 'pendiente' }],
  portada: { id: 'z', estado: 'ejemplo' },
};

it('encuentra lo que falta a cualquier nivel y dice dónde', () => {
  expect(sinConfirmar(contenido)).toEqual([
    'marca.negocio (pendiente)',
    'cursos.a.precio (ejemplo)',
    'cursos.b (pendiente)',
    'mezcla.2 (pendiente)',
    'portada (ejemplo)',
  ]);
});

const correo = { RESEND_API_KEY: 're_inventada', CONTACTO_DESTINO: 'destino@example.com' };

it('no reporta nada si todo está confirmado y el correo configurado', () => {
  expect(erroresDeLanzamiento({ telefono: { estado: 'confirmado' } }, correo)).toEqual([]);
});

it('impide lanzar con un formulario que no puede enviar, sin enseñar ningún valor', () => {
  expect(erroresDeLanzamiento({}, {})).toEqual([
    'Falta la variable RESEND_API_KEY',
    'Falta la variable CONTACTO_DESTINO',
  ]);
  expect(erroresDeLanzamiento({}, { ...correo, CONTACTO_DESTINO: '' })).toEqual([
    'Falta la variable CONTACTO_DESTINO',
  ]);
});

afterEach(() => vi.unstubAllEnvs());

it.each([
  ['si', true],
  ['no', false],
  [undefined, false],
])('con SITIO_PUBLICO=%s, público es %s', (valor, publico) => {
  vi.stubEnv('SITIO_PUBLICO', valor);
  expect(esPublico()).toBe(publico);
});

it('impide lanzar con una fecha de prueba', () => {
  expect(erroresDeLanzamiento({}, { ...correo, SITIO_FECHA_PRUEBA: '2027-01-15' })).toEqual([
    'SITIO_FECHA_PRUEBA está definida (2027-01-15)',
  ]);
});

it('la compilación para publicar pasa por el candado', { timeout: 60_000 }, () => {
  // La fecha de prueba nunca se puede publicar: sirve aunque un día todo el contenido esté confirmado.
  const env = { ...process.env, SITIO_PUBLICO: 'si', SITIO_FECHA_PRUEBA: '2027-01-15' };
  const { status, stderr } = spawnSync('pnpm build', { env, shell: true, encoding: 'utf8' });
  expect(stderr).toContain('No se puede lanzar');
  expect(status).not.toBe(0);
});
