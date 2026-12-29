import path from 'node:path';
import { loadEnvConfig } from '@next/env';
import type { NextConfig } from 'next';

// Load the repo-root .env (shared with the API). Variables are validated in src/env.ts.
loadEnvConfig(path.resolve(__dirname, '../..'));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Dev only. The dev server refuses JavaScript chunks and the HMR socket to any origin other
  // than localhost, so a phone opening http://<laptop LAN IP>:3000 got server-rendered HTML
  // that never hydrated (dead menu button). Allow private-network addresses (RFC 1918).
  // Production (`next start`) is unaffected.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*', '*.local'],
  transpilePackages: ['@msp/shared'],
};

export default nextConfig;
