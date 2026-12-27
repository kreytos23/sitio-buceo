import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Una zona distinta de México y de UTC: si el código olvida fijar la suya, las pruebas fallan en cualquier equipo.
process.env.TZ = 'Pacific/Honolulu';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
