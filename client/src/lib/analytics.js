
export function trackLead(formName) {
  if (
    typeof window === 'undefined' ||
    typeof window.gtag !== 'function'
  ) {
    console.error('GA4 gtag is not available');
    return;
  }

  console.log('GA4 lead event triggered:', formName);

  window.gtag('event', 'generate_lead', {
    form_name: formName,
    method: 'website',
    debug_mode: true
  });
}
