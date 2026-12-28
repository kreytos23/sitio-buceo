import { defineConfig } from 'vitest/config';

// Una zona distinta de México y de UTC: si el código olvida fijar la suya, las pruebas fallan en cualquier equipo.
process.env.TZ = 'Pacific/Honolulu';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    // Next resuelve `server-only` al compilar, sin instalarlo; fuera de Next se le señala el vacío.
    alias: { 'server-only': 'next/dist/compiled/server-only/empty.js' },
  },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
