export const PRODUCTION_API_URL = 'https://generationfix2-0-api.onrender.com/api/v1';

export function isProductionHost(hostname) {
  return !/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(String(hostname || ''));
}

export function resolveApiBaseUrl(configuredUrl, isProduction) {
  const configured = String(configuredUrl || '').trim().replace(/\/$/, '');
  const invalidProductionUrl = !/^https?:\/\//i.test(configured)
    || /localhost|127\.0\.0\.1/i.test(configured)
    || configured.startsWith('https://generationsfix-api.onrender.com');
  if (isProduction && invalidProductionUrl) return PRODUCTION_API_URL;
  return configured || '/api/v1';
}
