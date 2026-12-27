/** Rutas de todo dato cuyo `estado` no sea `confirmado`, a cualquier nivel. */
export function sinConfirmar(valor: unknown, ruta = ''): string[] {
  if (typeof valor !== 'object' || valor === null) return [];
  const propio =
    'estado' in valor && valor.estado !== 'confirmado' ? [`${ruta} (${String(valor.estado)})`] : [];
  const internos = Object.entries(valor).flatMap(([clave, hijo]) =>
    sinConfirmar(hijo, ruta ? `${ruta}.${clave}` : clave),
  );
  return [...propio, ...internos];
}

export function erroresDeLanzamiento(contenido: unknown, fechaPrueba?: string): string[] {
  const errores = sinConfirmar(contenido);
  if (fechaPrueba) errores.push(`SITIO_FECHA_PRUEBA está definida (${fechaPrueba})`);
  return errores;
}
