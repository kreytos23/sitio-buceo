import type { Idioma } from './idioma';

export type Estado = 'confirmado' | 'ejemplo' | 'pendiente';

export type Temporada = {
  id: string;
  destino: string;
  /** AAAA-MM-DD, inclusive. Fechas concretas: no se repiten solas cada año. */
  inicio: string;
  fin: string;
  /** Gana la mayor si coinciden dos temporadas. */
  prioridad: number;
  estado: Estado;
};

export type Campana = { tipo: 'activa' | 'proxima'; temporada: Temporada } | { tipo: 'general' };

/** Fecha de negocio AAAA-MM-DD (el formato de `en-CA`). */
export function hoyEnMexico(ahora: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ahora);
}

export function elegirCampana(temporadas: readonly Temporada[], hoy: string): Campana {
  const confirmadas = temporadas.filter((t) => t.estado === 'confirmado');

  const [activa] = confirmadas
    .filter((t) => t.inicio <= hoy && hoy <= t.fin)
    .sort((a, b) => b.prioridad - a.prioridad || a.fin.localeCompare(b.fin));
  if (activa) return { tipo: 'activa', temporada: activa };

  const [proxima] = confirmadas
    .filter((t) => t.inicio > hoy)
    .sort((a, b) => a.inicio.localeCompare(b.inicio) || b.prioridad - a.prioridad);
  return proxima ? { tipo: 'proxima', temporada: proxima } : { tipo: 'general' };
}

export function formatearRango(inicio: string, fin: string, idioma: Idioma): string {
  const union = idioma === 'es' ? 'al' : 'to';
  return `${formatearDia(inicio, idioma)} ${union} ${formatearDia(fin, idioma)}`;
}

/** «20 de marzo». */
export function formatearDia(fecha: string, idioma: Idioma): string {
  return new Intl.DateTimeFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
  }).format(new Date(fecha));
}

/** «15 de diciembre de 2026». */
export function formatearFecha(fecha: string, idioma: Idioma): string {
  return new Intl.DateTimeFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
    timeZone: 'UTC',
    dateStyle: 'long',
  }).format(new Date(fecha));
}

/** Una salida tiene día (AAAA-MM-DD) o, mientras David no lo fije, uno o dos meses del mismo año (AAAA-MM). */
export type Cuando = { dia: string } | { meses: [string] | [string, string] };

/** Todavía se puede anunciar. `hoy` es AAAA-MM-DD; un mes cuenta completo. */
export function vigente(cuando: Cuando, hoy: string): boolean {
  return 'dia' in cuando ? hoy <= cuando.dia : hoy.slice(0, 7) <= cuando.meses.at(-1)!;
}

/** «18 de julio de 2027», «febrero de 2027» o «noviembre y diciembre de 2027». */
export function formatearCuando(cuando: Cuando, idioma: Idioma): string {
  if ('dia' in cuando) return formatearFecha(cuando.dia, idioma);
  const mes = (valor: string, conAnio: boolean) =>
    new Intl.DateTimeFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
      timeZone: 'UTC',
      month: 'long',
      ...(conAnio && { year: 'numeric' }),
    }).format(new Date(valor));
  const [primero, segundo] = cuando.meses;
  if (!segundo) return mes(primero, true);
  return `${mes(primero, false)} ${idioma === 'es' ? 'y' : 'and'} ${mes(segundo, true)}`;
}
