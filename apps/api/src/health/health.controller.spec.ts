import { healthResponseSchema } from '@msp/shared';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns a valid health response', () => {
    const body = new HealthController().check();
    expect(healthResponseSchema.parse(body)).toEqual(body);
    expect(body.service).toBe('api');
  });
});
