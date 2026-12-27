import { describe, expect, it } from 'vitest';
import { leerCampos, LIMITES, validarContacto } from '@/dominio/contacto';

const intereses = ['safari', 'nose'];
const bueno = {
  nombre: 'Ana Pérez',
  correo: 'ana@example.com',
  telefono: '+52 (55) 1234-5678',
  interes: 'safari',
  mensaje: 'Somos dos.\nEn marzo.',
};

const errores = (cambios: Record<string, unknown>) => {
  const r = validarContacto({ ...bueno, ...cambios }, intereses);
  return r.ok ? {} : r.errores;
};

it('acepta una solicitud completa y recorta los espacios de las orillas', () => {
  const sucio = Object.fromEntries(Object.entries(bueno).map(([k, v]) => [k, `  ${v}\t `]));
  expect(validarContacto(sucio, intereses)).toEqual({ ok: true, datos: bueno });
});

it('el teléfono es opcional', () => {
  expect(validarContacto({ ...bueno, telefono: undefined }, intereses)).toEqual({
    ok: true,
    datos: { ...bueno, telefono: '' },
  });
});

it('sin nada dice qué falta, campo por campo', () => {
  expect(validarContacto({}, intereses)).toEqual({
    ok: false,
    errores: { nombre: 'falta', correo: 'falta', interes: 'falta', mensaje: 'falta' },
  });
});

it('solo espacios, o algo que no es texto, cuenta como vacío', () => {
  expect(errores({ nombre: '   ', mensaje: new Blob(['x']) })).toEqual({ nombre: 'falta', mensaje: 'falta' });
});

it('los límites son los acordados', () => {
  expect(LIMITES).toEqual({ nombre: 80, correo: 254, telefono: 30, mensaje: 2000 });
});

it.each([
  ['nombre', 'a'.repeat(80), 'a'.repeat(81)],
  ['correo', `${'a'.repeat(242)}@example.com`, `${'a'.repeat(243)}@example.com`],
  ['telefono', '1'.repeat(30), '1'.repeat(31)],
  ['mensaje', 'a'.repeat(2000), 'a'.repeat(2001)],
])('%s: en el límite pasa y con uno más es largo', (campo, justo, pasado) => {
  expect(errores({ [campo]: justo })).toEqual({});
  expect(errores({ [campo]: pasado })).toEqual({ [campo]: 'largo' });
});

it('los saltos de línea del formulario (CRLF) cuentan como uno', () => {
  const mensaje = `${'a'.repeat(999)}\r\n${'a'.repeat(1000)}`;
  const r = validarContacto({ ...bueno, mensaje }, intereses);
  expect(r.ok && r.datos.mensaje).toBe(`${'a'.repeat(999)}\n${'a'.repeat(1000)}`);
});

describe.each(['nombre', 'correo', 'telefono'])('%s, de un solo renglón', (campo) => {
  // Con esto se cuelan cabeceras en un correo.
  it.each(['\r', '\n', '\0', '\t', '\u007f', '\u0085', '\u2028', '\u2029'])('rechaza %j en medio', (c) => {
    const valor = String(bueno[campo as keyof typeof bueno]);
    expect(errores({ [campo]: `${valor.slice(0, 2)}${c}${valor.slice(2)}` })).toEqual({ [campo]: 'formato' });
  });
});

it.each(['a@b.co', 'ana.perez+buceo@correo.example.com.mx', 'ñandú@example.com'])(
  'correo válido: %s',
  (c) => {
    expect(errores({ correo: c })).toEqual({});
  },
);

it.each([
  'ana',
  'ana@',
  '@example.com',
  'ana@example',
  'ana@.com',
  'ana@example.',
  'ana@example..com',
  'a@@example.com',
  'ana perez@example.com',
  'ana@example.com,otra@example.com',
  'ana@example.com;otra@example.com',
  '<ana@example.com>',
  'Ana <ana@example.com>',
  '"ana"@example.com',
  'ana@[127.0.0.1]',
  'x:ana@example.com',
  'ana(x)@example.com',
  'ana\\@example.com',
])('correo sin forma: %s', (correo) => {
  expect(errores({ correo })).toEqual({ correo: 'formato' });
});

it.each(['12345678a', 'llámame', '55.1234.5678'])('teléfono con otros signos: %s', (telefono) => {
  expect(errores({ telefono })).toEqual({ telefono: 'formato' });
});

it('el interés tiene que estar en la lista recibida', () => {
  expect(errores({ interes: 'apnea' })).toEqual({ interes: 'formato' });
  expect(errores({ interes: 'nose' })).toEqual({});
});

it('un correo larguísimo y además mal escrito se reporta como largo', () => {
  expect(errores({ correo: 'a'.repeat(300) })).toEqual({ correo: 'largo' });
});

it('del formulario lee solo sus campos, tal cual vienen', () => {
  const datos = new FormData();
  datos.set('nombre', ' Ana ');
  datos.set('campo_extra', 'x');
  expect(leerCampos(datos)).toEqual({ nombre: ' Ana ', correo: '', telefono: '', interes: '', mensaje: '' });
});

it.each(['\u200b', '\u200d', '\u00ad', '\ufeff', '\u202e'])(
  'rechaza un correo con un carácter que no se ve (%j): la respuesta no llegaría',
  (invisible) => {
    expect(errores({ correo: `ana${invisible}@example.com` })).toEqual({ correo: 'formato' });
    expect(errores({ correo: `ana@exam${invisible}ple.com` })).toEqual({ correo: 'formato' });
  },
);

it('el nombre no puede voltear el texto del correo, pero sí llevar uniones de letras', () => {
  expect(errores({ nombre: 'Ana \u202egrof' })).toEqual({ nombre: 'formato' });
  expect(errores({ nombre: 'علی\u200cرضا' })).toEqual({});
});
