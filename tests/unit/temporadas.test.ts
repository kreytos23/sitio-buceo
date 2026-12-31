import { describe, expect, it } from 'vitest';
import {
  elegirCampana,
  formatearFecha,
  formatearRango,
  hoyEnMexico,
  type Temporada,
} from '@/dominio/temporadas';

const temporada = (cambios: Partial<Temporada>): Temporada => ({
  id: 'ballenas',
  destino: 'zihuatanejo',
  inicio: '2026-12-15',
  fin: '2027-03-20',
  prioridad: 1,
  estado: 'confirmado',
  ...cambios,
});

describe('hoyEnMexico', () => {
  it('usa la fecha de México y no la UTC', () => {
    expect(hoyEnMexico(new Date('2027-03-21T05:59:59Z'))).toBe('2027-03-20');
    expect(hoyEnMexico(new Date('2027-03-21T06:00:00Z'))).toBe('2027-03-21');
  });
});

describe('elegirCampana', () => {
  const ballenas = temporada({});

  it.each(['2026-12-15', '2027-01-01', '2027-03-20'])('está activa el %s', (hoy) => {
    expect(elegirCampana([ballenas], hoy)).toEqual({ tipo: 'activa', temporada: ballenas });
  });

  it('anuncia la próxima un día antes de empezar', () => {
    expect(elegirCampana([ballenas], '2026-12-14')).toEqual({ tipo: 'proxima', temporada: ballenas });
  });

  it('no anuncia nada al día siguiente de terminar', () => {
    expect(elegirCampana([ballenas], '2027-03-21')).toEqual({ tipo: 'general' });
  });

  it('gana la mayor prioridad aunque termine después', () => {
    const otra = temporada({ id: 'otra', prioridad: 2, fin: '2027-06-01' });
    expect(elegirCampana([ballenas, otra], '2027-01-01')).toEqual({ tipo: 'activa', temporada: otra });
  });

  it('si empatan gana la que termina antes', () => {
    const corta = temporada({ id: 'corta', fin: '2027-01-31' });
    expect(elegirCampana([ballenas, corta], '2027-01-01')).toEqual({ tipo: 'activa', temporada: corta });
  });

  it('elige la próxima más cercana', () => {
    const lejana = temporada({ id: 'lejana', inicio: '2027-10-01', fin: '2027-11-30', prioridad: 9 });
    const cercana = temporada({ id: 'cercana', inicio: '2027-05-01', fin: '2027-06-30' });
    expect(elegirCampana([lejana, cercana], '2027-04-01')).toEqual({ tipo: 'proxima', temporada: cercana });
  });

  it('si dos próximas empiezan el mismo día gana la mayor prioridad', () => {
    const otra = temporada({ id: 'otra', prioridad: 2 });
    expect(elegirCampana([ballenas, otra], '2026-12-01')).toEqual({ tipo: 'proxima', temporada: otra });
  });

  it.each(['ejemplo', 'pendiente'] as const)('ignora una temporada con estado %s', (estado) => {
    expect(elegirCampana([temporada({ estado })], '2027-01-01')).toEqual({ tipo: 'general' });
  });
});

describe('formatearRango', () => {
  it('escribe el rango en cada idioma', () => {
    expect(formatearRango('2026-12-15', '2027-03-20', 'es')).toBe('15 de diciembre al 20 de marzo');
    expect(formatearRango('2026-12-15', '2027-03-20', 'en')).toBe('December 15 to March 20');
  });
});

it('formatearFecha escribe el día que es, sin correrlo por la zona horaria', () => {
  expect(formatearFecha('2026-12-01', 'es')).toBe('1 de diciembre de 2026');
  expect(formatearFecha('2026-12-01', 'en')).toBe('December 1, 2026');
});
