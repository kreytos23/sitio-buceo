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
    // El recorrido, también en el motor de Safari. Solo en CI: el flujo instala WebKit; en un equipo, con
    // `CI=1` tras `pnpm exec playwright install webkit`.
    ...(process.env.CI
      ? [{ name: 'webkit', testMatch: 'recorrido.spec.ts', use: { ...devices['iPhone 15'] } }]
      : []),
  ],
  webServer: {
    // La fecha fija evita que las pruebas cambien de resultado al terminar la temporada.
    command: `pnpm build && pnpm start -p ${puerto}`,
    env: {
      SITIO_FECHA_PRUEBA: '2027-01-15',
      // Las páginas se generan al compilar: con esto su dirección lleva el puerto de las pruebas.
      PORT: String(puerto),
      // Valores inventados. El Resend falso se carga antes que Next: nada sale a la API real.
      RESEND_API_KEY: 're_inventada',
      CONTACTO_DESTINO: 'destino@example.com',
      NODE_OPTIONS: `--import ${new URL('./tests/e2e/resend-falso.mjs', import.meta.url).href}`,
    },
    url: `http://localhost:${puerto}/es`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
