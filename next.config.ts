import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  // `next dev` escribiría un AGENTS.md en la raíz cada vez que arranca.
  agentRules: false,
  // El formulario de contacto es lo único que recibe datos: un cuerpo mayor no se lee.
  experimental: { serverActions: { bodySizeLimit: '20kb' } },
};

export default config;
