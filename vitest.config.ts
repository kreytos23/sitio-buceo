import { defineConfig } from 'vitest/config';

// Una zona distinta de México y de UTC: si el código olvida fijar la suya, las pruebas fallan en cualquier equipo.
process.env.TZ = 'Pacific/Honolulu';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
