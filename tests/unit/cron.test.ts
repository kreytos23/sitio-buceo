import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { IDIOMAS } from '@/dominio/idioma';

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  crons?: { path: string; schedule: string }[];
};

it('cada portada se visita una vez al día, cuando la de ayer ya caducó', () => {
  expect(vercel.crons?.map((c) => c.path)).toEqual(IDIOMAS.map((idioma) => `/${idioma}`));
  for (const { schedule } of vercel.crons!) {
    // Una sola hora fija al día: es lo que admite el plan gratuito.
    const [minuto, hora, ...resto] = schedule.split(' ');
    expect(resto).toEqual(['*', '*', '*']);
    expect(Number(minuto)).toBeLessThan(60);
    // La campaña cambia a las 00:00 en México (UTC−6) y la página dura una hora: antes de las 07 UTC
    // podría seguir vigente la de ayer y la visita no la renovaría.
    expect(Number(hora)).toBeGreaterThanOrEqual(7);
  }
});
