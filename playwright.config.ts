import { defineConfig, devices } from '@playwright/test';

const puerto = 3200;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://localhost:${puerto}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // La fecha fija evita que las pruebas cambien de resultado al terminar la temporada.
    command: `pnpm build && pnpm start -p ${puerto}`,
    env: { SITIO_FECHA_PRUEBA: '2027-01-15' },
    url: `http://localhost:${puerto}/es`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
