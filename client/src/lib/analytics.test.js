import { afterEach, describe, expect, it, vi } from 'vitest';
import { trackLead } from './analytics';

afterEach(() => {
  delete window.gtag;
});

describe('trackLead', () => {
  it('records a privacy-safe GA4 lead event', () => {
    window.gtag = vi.fn();

    trackLead('contact_form');

    expect(window.gtag).toHaveBeenCalledWith('event', 'generate_lead', {
      form_name: 'contact_form',
      method: 'website'
    });
  });

  it('does nothing when GA4 is unavailable', () => {
    expect(() => trackLead('consultation_form')).not.toThrow();
  });
});
