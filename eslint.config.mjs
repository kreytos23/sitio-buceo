import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const configuracion = [
  ...nextVitals,
  ...nextTs,
  { rules: { 'react/no-danger': 'error' } },
  {
    ignores: [
      '.next/**',
      'playwright-report/**',
      'test-results/**',
      'reports/**',
      '.stryker-tmp/**',
      'coverage/**',
      '.claude/**',
      'docs/**',
      'next-env.d.ts',
    ],
  },
];

export default configuracion;
