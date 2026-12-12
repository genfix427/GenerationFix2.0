import { cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Seo from './Seo';

afterEach(() => {
  cleanup();
  document.head.querySelectorAll('link[rel="canonical"], meta[name="keywords"], script[data-generationsfix-schema]').forEach((node) => node.remove());
});

describe('Seo', () => {
  it('publishes unique canonical, social, crawl, and structured metadata', async () => {
    render(<Seo path="/contact" />);
    await waitFor(() => expect(document.title).toBe('Contact Our Miami Digital Marketing Agency | GenerationsFix'));
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', expect.stringContaining('Contact GenerationsFix'));
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'index, follow, max-image-preview:large');
    expect(new URL(document.head.querySelector('meta[property="og:url"]').getAttribute('content')).pathname).toBe('/contact/');
    expect(document.head.querySelector('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    expect(new URL(document.head.querySelector('link[rel="canonical"]').getAttribute('href')).pathname).toBe('/contact/');
    expect(document.head.querySelector('script[data-generationsfix-schema]')?.textContent).toContain('BreadcrumbList');
    expect(document.head.querySelector('script[data-generationsfix-schema]')?.textContent).toContain('ContactPage');
  });

  it('marks legal pages as noindex while allowing link discovery', async () => {
    render(<Seo path="/privacy" />);
    await waitFor(() => expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow'));
  });

  it('publishes the researched keyword map on targeted landing pages', async () => {
    render(<Seo path="/services/seo" />);
    await waitFor(() => expect(document.title).toBe('SEO Company Miami | GenerationsFix'));
    expect(document.head.querySelector('meta[name="keywords"]')).toHaveAttribute('content', expect.stringContaining('local SEO services Miami'));
    expect(document.head.querySelector('script[data-generationsfix-schema]')?.textContent).toContain('Service');
  });

  it('publishes AboutPage schema on the about page', async () => {
    render(<Seo path="/about" />);
    await waitFor(() => expect(document.title).toBe('About Our Miami Digital Marketing Agency | GenerationsFix'));
    const schema = document.head.querySelector('script[data-generationsfix-schema]')?.textContent;
    expect(schema).toContain('BreadcrumbList');
    expect(schema).toContain('AboutPage');
  });

  it('uses an exact title when a page title must stay within the search result limit', async () => {
    render(<Seo path="/work" />);
    await waitFor(() => expect(document.title).toBe('How We Work | Miami Digital Marketing Agency'));
    expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'How We Work | Miami Digital Marketing Agency');
  });
});
