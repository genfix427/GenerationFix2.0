import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../app.js';

const productionOrigins = [
  'https://www.generationsfix.com',
  'https://admin.generationsfix.com'
];

describe('production CORS allowlist', () => {
  it.each(productionOrigins)('allows preflight requests from %s', async (origin) => {
    const response = await request(app)
      .options('/api/v1/health')
      .set('Origin', origin)
      .set('Access-Control-Request-Method', 'GET')
      .expect(204);

    expect(response.headers['access-control-allow-origin']).toBe(origin);
    expect(response.headers['access-control-allow-credentials']).toBe('true');
  });

  it('rejects untrusted browser origins', async () => {
    await request(app)
      .options('/api/v1/health')
      .set('Origin', 'https://untrusted.example')
      .set('Access-Control-Request-Method', 'GET')
      .expect(403);
  });
});
