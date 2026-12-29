import type { ReactNode } from 'react';
import { getEnv } from '@/env';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/layout.css';
import './design.css';

// Evaluated at build time and at server start: fail fast on invalid configuration.
getEnv();

/** The internal design reference has its own root layout: it lives outside the /[locale] routes. */
export default function DesignLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
