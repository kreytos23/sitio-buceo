import type { NextConfig } from 'next';

/**
 * La página es estática y no admite nonce: por eso `unsafe-inline`. El único tercero es el video de
 * Instagram. Un origen nuevo se declara aquí (hay prueba que recorre la página).
 */
const politica = () =>
  [
    "default-src 'self'",
    // React usa `eval` para sus trazas, solo en desarrollo.
    `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    'frame-src https://www.instagram.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  // `next dev` escribiría un AGENTS.md en la raíz cada vez que arranca.
  agentRules: false,
  // El formulario de contacto es lo único que recibe datos: un cuerpo mayor no se lee.
  experimental: { serverActions: { bodySizeLimit: '20kb' } },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'Content-Security-Policy', value: politica() },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
  ],
};

export default config;
