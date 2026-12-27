import { afterEach, expect, it, vi } from 'vitest';
import config from '../../next.config';

afterEach(() => vi.unstubAllEnvs());

const directivas = async (entorno: string) => {
  vi.stubEnv('NODE_ENV', entorno);
  const reglas = await config.headers!();
  const csp = reglas[0]!.headers.find((c) => c.key === 'Content-Security-Policy')!.value;
  return csp.split('; ');
};

it('en producción no se permite eval', async () => {
  expect(await directivas('production')).toContain("script-src 'self' 'unsafe-inline'");
});

it('en desarrollo sí: React lo usa para sus trazas', async () => {
  expect(await directivas('development')).toContain("script-src 'self' 'unsafe-inline' 'unsafe-eval'");
});
