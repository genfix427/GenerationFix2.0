import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});

export const isCeo = user => ['ceo', 'admin'].includes(user?.role);
export const initials = name => String(name || 'GF').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
export const formatDate = (value, fallback = 'No date') => value
  ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value))
  : fallback;
export const formatMoney = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value || 0);
export const toDateInput = value => value ? new Date(value).toISOString().slice(0, 10) : '';
