import { describe, expect, it } from 'vitest';
import { PRODUCTION_API_URL, isProductionHost, resolveApiBaseUrl } from './api-config';

describe('public API configuration', () => {
  it('uses the live API when a production build receives a relative URL', () => {
    expect(resolveApiBaseUrl('/api/v1', true)).toBe(PRODUCTION_API_URL);
    expect(resolveApiBaseUrl('', true)).toBe(PRODUCTION_API_URL);
    expect(resolveApiBaseUrl('http://localhost:5000/api/v1', true)).toBe(PRODUCTION_API_URL);
    expect(resolveApiBaseUrl('https://generationsfix-api.onrender.com/api/v1', true)).toBe(PRODUCTION_API_URL);
  });

  it('preserves an explicitly configured absolute production API', () => {
    expect(resolveApiBaseUrl('https://api.example.com/api/v1/', true)).toBe('https://api.example.com/api/v1');
  });

  it('keeps the same-origin development fallback', () => {
    expect(resolveApiBaseUrl('', false)).toBe('/api/v1');
  });

  it('identifies deployed hosts without relying on build-time NODE_ENV', () => {
    expect(isProductionHost('www.generationsfix.com')).toBe(true);
    expect(isProductionHost('localhost')).toBe(false);
    expect(isProductionHost('127.0.0.1')).toBe(false);
  });
});
