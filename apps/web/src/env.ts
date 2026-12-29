import { z } from 'zod';

/** Environment variables the web app needs. Only NEXT_PUBLIC_* values reach the browser. */
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default('http://localhost:4000'),
});

export type WebEnv = z.infer<typeof envSchema>;

export function parseEnv(source: Record<string, unknown>): WebEnv {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export function getEnv(): WebEnv {
  return parseEnv({ NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL });
}
