export const siteImages = Object.freeze({
  '/images/agency-team.webp': {
    width: 1536,
    height: 1024,
    alt: 'Marketing team collaborating on a digital growth strategy'
  },
  '/images/miami-hero.webp': {
    width: 1774,
    height: 887,
    alt: 'Miami skyline across Biscayne Bay at blue hour'
  },
  '/images/miami-hospitality.webp': {
    width: 1672,
    height: 941,
    alt: 'Restaurant host welcoming guests at a waterfront Miami venue'
  },
  '/images/growth-system.webp': {
    width: 1672,
    height: 941,
    alt: 'Abstract glass loops representing a connected digital growth system'
  },
  '/images/brand-studio.webp': {
    width: 1448,
    height: 1086,
    alt: 'Brand identity moodboard with color swatches and digital design screens'
  },
  '/images/performance-marketing.webp': {
    width: 1448,
    height: 1086,
    alt: 'Marketer reviewing campaign performance analytics on a large display'
  }
});

export function getSiteImage(src) {
  return siteImages[src] || null;
}
