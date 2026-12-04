import { useEffect } from 'react';

export default function Seo({ title, description, path = '' }) {
  const base = import.meta.env.VITE_SITE_URL || 'https://generationsfix.com';
  const fullTitle = title ? `${title} | GenerationsFix` : 'GenerationsFix — Miami Digital Growth Agency';
  useEffect(() => {
    document.title = fullTitle;
    const set = (selector, attr, value) => { let node = document.head.querySelector(selector); if (!node) { node = document.createElement(selector.startsWith('link') ? 'link' : 'meta'); document.head.appendChild(node); } Object.entries(attr).forEach(([k,v]) => node.setAttribute(k,v)); node.setAttribute('content', value); };
    set('meta[name="description"]', { name:'description' }, description);
    set('meta[property="og:title"]', { property:'og:title' }, fullTitle);
    set('meta[property="og:description"]', { property:'og:description' }, description);
    set('meta[property="og:url"]', { property:'og:url' }, `${base}${path}`);
    set('meta[name="twitter:card"]', { name:'twitter:card' }, 'summary_large_image');
    let canonical = document.head.querySelector('link[rel="canonical"]'); if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); } canonical.href = `${base}${path}`;
  }, [base, description, fullTitle, path]);
  return null;
}
