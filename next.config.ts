import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  // `next dev` escribiría un AGENTS.md en la raíz cada vez que arranca.
  agentRules: false,
};

export default config;
