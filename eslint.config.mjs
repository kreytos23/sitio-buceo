import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const configuracion = [
  ...nextVitals,
  ...nextTs,
  { rules: { 'react/no-danger': 'error' } },
  {
    files: ['src/**'],
    ignores: ['src/movimiento/**'],
    rules: { 'no-restricted-imports': ['error', { patterns: ['gsap', 'gsap/*', '@gsap/*'] }] },
  },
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
