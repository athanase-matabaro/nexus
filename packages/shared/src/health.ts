import { z } from 'zod';

/** Response body of the health-check endpoints of both apps. */
export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.enum(['api', 'web']),
  timestamp: z.iso.datetime(),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
