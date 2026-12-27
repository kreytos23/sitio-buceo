import type { Idioma } from './idioma';

/** Siempre «$4,500 MXN»: el símbolo solo se confundiría con dólares. */
export function formatearPrecio(pesos: number, idioma: Idioma): string {
  const formato = new Intl.NumberFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
    style: 'currency',
    currency: 'MXN',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  });
  return `${formato.format(pesos)} MXN`;
}
