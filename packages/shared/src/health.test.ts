import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from './health';

describe('healthResponseSchema', () => {
  it('accepts a valid health response', () => {
    const result = healthResponseSchema.safeParse({
      status: 'ok',
      service: 'api',
      timestamp: new Date().toISOString(),
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown service or status', () => {
    expect(
      healthResponseSchema.safeParse({ status: 'down', service: 'db', timestamp: 'x' }).success,
    ).toBe(false);
  });
});
