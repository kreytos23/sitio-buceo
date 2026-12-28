export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const esIdioma = (valor: string): valor is Idioma => (IDIOMAS as readonly string[]).includes(valor);

/** Idioma publicado con mayor peso en `Accept-Language`; español si no hay ninguno. */
export function elegirIdioma(cabecera: string | null): Idioma {
  let mejor: Idioma = 'es';
  let mejorPeso = 0;
  for (const parte of (cabecera ?? '').toLowerCase().split(',')) {
    const [etiqueta = '', ...parametros] = parte.split(';').map((p) => p.trim());
    const base = etiqueta.split('-')[0] ?? '';
    const q = parametros.find((p) => p.startsWith('q='));
    const peso = q ? Number(q.slice(2)) : 1;
    // Un peso ilegible es NaN y nunca gana la comparación.
    if (esIdioma(base) && peso > mejorPeso) {
      mejor = base;
      mejorPeso = peso;
    }
  }
  return mejor;
}
