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
  const formato = new Intl.DateTimeFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
  });
  const union = idioma === 'es' ? 'al' : 'to';
  return `${formato.format(new Date(inicio))} ${union} ${formato.format(new Date(fin))}`;
}

/** «15 de diciembre de 2026». */
export function formatearFecha(fecha: string, idioma: Idioma): string {
  return new Intl.DateTimeFormat(idioma === 'es' ? 'es-MX' : 'en-US', {
    timeZone: 'UTC',
    dateStyle: 'long',
  }).format(new Date(fecha));
}
