import axios from 'axios';
import { isProductionHost, resolveApiBaseUrl } from './api-config';

const productionHost = typeof window !== 'undefined' && isProductionHost(window.location.hostname);

export const api = axios.create({
  baseURL: resolveApiBaseUrl(import.meta.env.VITE_API_URL, productionHost),
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.response.use(response => {
  const contentType = String(response.headers?.['content-type'] || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return Promise.reject(new Error('The API returned an invalid response.'));
  }
  return response;
});

export const cn = (...classes) => classes.filter(Boolean).join(' ');
