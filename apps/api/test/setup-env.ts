// Test-only defaults so the app can boot without a local .env file.
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL ??= 'postgresql://msp:msp@localhost:5432/msp';
process.env.REDIS_URL ??= 'redis://localhost:6379';
