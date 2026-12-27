import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { IDIOMAS } from '@/dominio/idioma';

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  crons?: { path: string; schedule: string }[];
};

it('cada portada se visita una vez al día, pasada la medianoche de México', () => {
  expect(vercel.crons?.map((c) => c.path)).toEqual(IDIOMAS.map((idioma) => `/${idioma}`));
  for (const { schedule } of vercel.crons!) {
    // Una sola hora fija al día: es lo que admite el plan gratuito.
    const [minuto, hora, ...resto] = schedule.split(' ');
    expect(resto).toEqual(['*', '*', '*']);
    expect(Number(minuto)).toBeLessThan(60);
    // La campaña cambia a las 00:00 en México (UTC−6): antes de las 06 UTC todavía es ayer.
    expect(Number(hora)).toBeGreaterThanOrEqual(6);
  }
});
