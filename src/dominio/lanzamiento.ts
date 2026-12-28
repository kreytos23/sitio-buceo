/** Sin publicar, el sitio lleva `noindex` y puede tener datos de ejemplo. */
export const esPublico = (): boolean => process.env.SITIO_PUBLICO === 'si';

/** En las listas, el `id` dice más que la posición. */
const nombreDe = (padre: object, clave: string, hijo: unknown): string =>
  Array.isArray(padre) && typeof hijo === 'object' && hijo !== null && 'id' in hijo ? String(hijo.id) : clave;

/** Rutas de todo dato cuyo `estado` no sea `confirmado`, a cualquier nivel. */
export function sinConfirmar(valor: unknown, ruta = ''): string[] {
  if (typeof valor !== 'object' || valor === null) return [];
  const propio =
    'estado' in valor && valor.estado !== 'confirmado' ? [`${ruta} (${String(valor.estado)})`] : [];
  const internos = Object.entries(valor).flatMap(([clave, hijo]) => {
    const nombre = nombreDe(valor, clave, hijo);
    return sinConfirmar(hijo, ruta ? `${ruta}.${nombre}` : nombre);
  });
  return [...propio, ...internos];
}

/** Sin ellas el formulario de contacto responde siempre que no se pudo enviar. */
const NECESARIAS = ['RESEND_API_KEY', 'CONTACTO_DESTINO'];

/** De las variables solo dice el nombre: el registro de compilación lo lee más gente. */
export function erroresDeLanzamiento(
  contenido: unknown,
  entorno: Readonly<Record<string, string | undefined>>,
): string[] {
  const errores = sinConfirmar(contenido);
  for (const nombre of NECESARIAS) if (!entorno[nombre]) errores.push(`Falta la variable ${nombre}`);
  const fechaPrueba = entorno.SITIO_FECHA_PRUEBA;
  if (fechaPrueba) errores.push(`SITIO_FECHA_PRUEBA está definida (${fechaPrueba})`);
  return errores;
}
