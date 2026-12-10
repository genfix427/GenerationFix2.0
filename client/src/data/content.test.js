import { describe, expect, it } from 'vitest';
import { services } from './content';

const retiredSlugs = [
  'local-seo',
  'branding-creative-design',
  'lead-generation',
  'conversion-rate-optimization',
  'reputation-management',
  'marketing-automation',
  'digital-strategy-consulting'
];

describe('public service catalog', () => {
  it('contains only the nine active services', () => {
    expect(services).toHaveLength(9);
    expect(services.map((service) => service.slug)).not.toEqual(expect.arrayContaining(retiredSlugs));
  });
});
