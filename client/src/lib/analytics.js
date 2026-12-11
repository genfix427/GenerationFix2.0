export function trackLead(formName) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  window.gtag('event', 'generate_lead', {
    form_name: formName,
    method: 'website'
  });
}
