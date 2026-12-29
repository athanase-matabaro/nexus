import { describe, expect, it } from 'vitest';
import { parseEnv } from './env';

describe('parseEnv', () => {
  it('defaults NEXT_PUBLIC_API_URL for local development', () => {
    expect(parseEnv({}).NEXT_PUBLIC_API_URL).toBe('http://localhost:4000');
  });

  it('rejects an invalid NEXT_PUBLIC_API_URL', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_API_URL: 'not a url' })).toThrow(/NEXT_PUBLIC_API_URL/);
  });
});
