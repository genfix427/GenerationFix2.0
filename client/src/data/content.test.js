import { describe, expect, it } from 'vitest';
import { services } from './content';

const retiredSlugs = [
  'local-seo',
  'branding-creative-design',
  'search-engine-optimization',
  'website-design-development',
  'google-ads-ppc',
  'conversion-rate-optimization',
  'reputation-management',
  'marketing-automation',
  'digital-strategy-consulting'
];

describe('public service catalog', () => {
  it('contains the eleven active services and researched Miami landing pages', () => {
    expect(services).toHaveLength(11);
    expect(services.map((service) => service.slug)).not.toEqual(expect.arrayContaining(retiredSlugs));
    expect(services.map((service) => service.slug)).toEqual(expect.arrayContaining(['seo', 'website-development', 'ppc', 'social-media-marketing', 'email-marketing', 'lead-generation', 'branding']));
  });

  it('defines a unique process heading for every service', () => {
    const headings = services.map((service) => service.processHeading);
    expect(headings.every(Boolean)).toBe(true);
    expect(new Set(headings).size).toBe(services.length);
  });
});
