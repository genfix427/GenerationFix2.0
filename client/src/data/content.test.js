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

  it('provides useful service-specific copy instead of thin shared templates', () => {
    services.forEach((service) => {
      expect(service.marketLens.length).toBeGreaterThan(80);
      expect(service.seoContent.paragraphs).toHaveLength(2);
      expect(service.seoContent.paragraphs.every((paragraph) => paragraph.length > 100)).toBe(true);
      expect(service.engagementIntro.length).toBeGreaterThan(80);
      expect(service.howWeWork.length).toBeGreaterThan(80);
      expect(service.outcomes).toHaveLength(4);
    });
  });
});
