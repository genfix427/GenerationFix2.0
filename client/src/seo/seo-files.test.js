import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE, indexablePaths, serviceMetadata } from './config';

const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8');
const retiredServiceSlugs = [
  'local-seo',
  'branding-creative-design',
  'lead-generation',
  'conversion-rate-optimization',
  'reputation-management',
  'marketing-automation',
  'digital-strategy-consulting'
];

describe('public SEO discovery files', () => {
  it('uses the live www canonical domain everywhere', () => {
    expect(SITE.origin).toBe('https://www.generationsfix.com');
    expect(robots).toContain(`Sitemap: ${SITE.origin}/sitemap.xml`);

    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(urls).toHaveLength(indexablePaths.length + Object.keys(serviceMetadata).length);
    expect(urls.every((url) => url.startsWith(`${SITE.origin}/`))).toBe(true);
  });

  it('does not advertise retired service URLs', () => {
    retiredServiceSlugs.forEach((slug) => {
      expect(sitemap).not.toContain(`/services/${slug}/`);
    });
  });
});
