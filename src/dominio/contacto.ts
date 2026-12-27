export const LIMITES = { nombre: 80, correo: 254, telefono: 30, mensaje: 2000 } as const;

/** En el orden del formulario: el primero con error recibe el foco. */
export const CAMPOS = ['nombre', 'correo', 'telefono', 'interes', 'mensaje'] as const;

export type Campo = (typeof CAMPOS)[number];
export type Datos = Record<Campo, string>;
export type Errores = Partial<Record<Campo, 'falta' | 'formato' | 'largo'>>;
export type Validacion = { ok: true; datos: Datos } | { ok: false; errores: Errores };

// Con un salto de línea en un campo de un renglón se cuelan cabeceras en el correo; con un carácter
// de dirección, el texto se lee al revés de como está escrito.
const CONTROL = /[\p{Cc}\p{Bidi_Control}\u2028\u2029]/u;
// Un solo destinatario: ni comas, ni ángulos, ni nada con lo que se arme una lista o un nombre. Tampoco
// caracteres que no se ven (`Cf`): se cuelan al pegar y la respuesta no llegaría.
const PARTE = String.raw`[^\s@.,;:<>()\[\]\\"\p{Cf}]+`;
const CORREO = new RegExp(String.raw`^[^\s@,;:<>()\[\]\\"\p{Cf}]+@(${PARTE}\.)+${PARTE}$`, 'u');
const TELEFONO = /^[0-9 ()+-]*$/;

/** Lo que trae el formulario, tal cual: es lo que hay que devolver para no perderlo. */
export const leerCampos = (formulario: { get(campo: string): unknown }): Datos =>
  Object.fromEntries(CAMPOS.map((campo) => [campo, String(formulario.get(campo) ?? '')])) as Datos;

const texto = (valor: unknown) => (typeof valor === 'string' ? valor.trim() : '');

/** La usan el navegador, para avisar antes de enviar, y el servidor, que es quien manda. */
export function validarContacto(
  entrada: Partial<Record<Campo, unknown>>,
  intereses: readonly string[],
): Validacion {
  const datos: Datos = {
    nombre: texto(entrada.nombre),
    correo: texto(entrada.correo),
    telefono: texto(entrada.telefono),
    interes: texto(entrada.interes),
    // El navegador manda CRLF: contarlo doble rechazaría lo que en pantalla sí cabe.
    mensaje: texto(entrada.mensaje).replaceAll('\r\n', '\n'),
  };
  const errores: Errores = {};

  for (const campo of CAMPOS) {
    const valor = datos[campo];
    if (!valor) {
      if (campo !== 'telefono') errores[campo] = 'falta';
    } else if (campo === 'interes') {
      if (!intereses.includes(valor)) errores[campo] = 'formato';
    } else if (valor.length > LIMITES[campo]) {
      errores[campo] = 'largo';
    } else if (campo !== 'mensaje' && CONTROL.test(valor)) {
      errores[campo] = 'formato';
    }
  }
  if (!errores.correo && datos.correo && !CORREO.test(datos.correo)) errores.correo = 'formato';
  if (!errores.telefono && !TELEFONO.test(datos.telefono)) errores.telefono = 'formato';

  return Object.keys(errores).length > 0 ? { ok: false, errores } : { ok: true, datos };
}
