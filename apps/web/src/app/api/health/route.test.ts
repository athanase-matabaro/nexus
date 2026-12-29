import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from '@msp/shared';
import { GET } from './route';

describe('GET /api/health', () => {
  it('returns 200 with a valid health body', async () => {
    const res = GET();
    expect(res.status).toBe(200);
    const body = healthResponseSchema.parse(await res.json());
    expect(body.service).toBe('web');
  });
});
