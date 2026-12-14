import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ServiceDetail from './ServiceDetail';

const serviceProcessHeadings = [
  ['seo', 'A practical SEO strategy built for sustainable growth.'],
  ['ppc', 'A paid advertising strategy focused on profitable growth.'],
  ['website-development', 'A website development process built around your business.'],
  ['email-marketing', 'An email marketing system designed to build customer relationships.'],
  ['branding', 'A brand strategy process built around your identity.'],
  ['lead-generation', 'A lead generation process focused on qualified opportunities.'],
  ['social-media-marketing', 'A social media strategy built around your audience.'],
  ['social-media-management', 'A consistent social media management process.'],
  ['facebook-instagram-advertising', 'A Meta advertising strategy built to generate demand.'],
  ['content-marketing', 'A content strategy designed to build trust and visibility.'],
  ['technical-seo', 'A technical SEO process built for measurable growth.']
];

afterEach(() => {
  cleanup();
  document.head.querySelector('script[data-generationsfix-schema]')?.remove();
});

describe('ServiceDetail process heading', () => {
  it.each(serviceProcessHeadings)('renders the approved process H2 for %s', (slug, processHeading) => {
    render(
      <MemoryRouter initialEntries={[`/services/${slug}/`]}>
        <Routes>
          <Route path="/services/:slug/" element={<ServiceDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 2, name: processHeading })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.queryByRole('heading', { level: 2, name: 'A practical system, not a disconnected set of tasks.' })).not.toBeInTheDocument();
  });

  it('preserves the existing Google Ads and PPC page content at its legacy canonical route', () => {
    render(
      <MemoryRouter initialEntries={['/services/google-ads-ppc/']}>
        <Routes>
          <Route path="/services/:slug/" element={<ServiceDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Google Ads & PPC' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'A practical system, not a disconnected set of tasks.' })).toBeInTheDocument();
    expect(screen.getByText('Capture active demand with disciplined targeting, creative testing, and clear attribution.')).toBeInTheDocument();
  });
});
