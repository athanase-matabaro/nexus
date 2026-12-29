import type { HealthResponse } from '@msp/shared';

export const dynamic = 'force-dynamic';

export function GET() {
  const body: HealthResponse = {
    status: 'ok',
    service: 'web',
    timestamp: new Date().toISOString(),
  };
  return Response.json(body);
}
