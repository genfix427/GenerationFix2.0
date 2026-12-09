export const SITE = {
  name: 'GenerationsFix', legalName: 'GenerationsFix', origin: 'https://generationsfix.com', locale: 'en_US',
  defaultTitle: 'Miami Digital Marketing Agency & SEO Company | GenerationsFix',
  defaultDescription: 'GenerationsFix is a Miami digital marketing agency helping businesses grow through SEO, web design, paid media, branding, content, and marketing automation.',
  defaultImage: '/images/miami-hero.webp',
  defaultImageAlt: 'Miami skyline at blue hour, home of GenerationsFix digital agency',
  phone: '+17865056525', email: 'ruhan.syed@generationsfix.com',
  address: { streetAddress: '821 SW 2nd St #10', addressLocality: 'Miami', addressRegion: 'FL', postalCode: '33130', addressCountry: 'US' }
};

export const pageMetadata = {
  '/': { title: 'Miami Digital Marketing Agency & SEO Company', description: SITE.defaultDescription, image: '/images/miami-hero.webp' },
  '/services': { title: 'Digital Marketing Services in Miami', description: 'Explore 16 connected digital marketing services from GenerationsFix, including SEO, web design, PPC, social media, branding, lead generation, and automation.', image: '/images/performance-marketing.webp' },
  '/about': { title: 'About Our Miami Digital Marketing Agency', description: 'Meet GenerationsFix, an independent Miami digital agency connecting strategy, creative, media, technology, and measurement around business growth.', image: '/images/agency-team.webp' },
  '/industries': { title: 'Digital Marketing Solutions by Industry', description: 'Growth strategy and digital marketing for hospitality, real estate, professional services, health and wellness, home services, retail, and e-commerce.', image: '/images/miami-hospitality.webp' },
  '/work': { title: 'How Our Miami Digital Marketing Agency Works', description: 'See how GenerationsFix connects strategy, brand, digital experience, media, technology, and measurement for Miami businesses.', image: '/images/brand-studio.webp' },
  '/pricing': { title: 'Digital Marketing Engagements & Pricing', description: 'Compare GenerationsFix engagement models for focused strategy sprints, ongoing growth partnerships, and embedded cross-channel marketing support.', image: '/images/growth-system.webp' },
  '/blog': { title: 'Digital Marketing & SEO Insights', description: 'Practical insights from GenerationsFix on SEO, brand strategy, paid media, digital experience, content, lead generation, and sustainable growth.', image: '/images/growth-system.webp' },
  '/contact': { title: 'Contact Our Miami Digital Marketing Agency', description: 'Contact GenerationsFix in Miami for SEO, web design, paid media, branding, lead generation, and digital growth support. Call +1 (786) 505-6525.', image: '/images/miami-hospitality.webp' },
  '/consultation': { title: 'Free Digital Marketing Consultation', description: 'Book a free digital marketing consultation with GenerationsFix. Share your goals and receive a clear recommendation for your next growth move.', image: '/images/agency-team.webp' },
  '/sitemap': { title: 'Website Sitemap', description: 'Browse the main pages, digital marketing services, resources, and contact information available on the GenerationsFix website.' },
  '/privacy': { title: 'Privacy Policy', description: 'Read the GenerationsFix privacy policy and learn how website and enquiry information is collected, used, retained, and protected.', noIndex: true },
  '/terms': { title: 'Terms & Conditions', description: 'Read the terms and conditions that govern use of the GenerationsFix website.', noIndex: true },
  '/cookies': { title: 'Cookie Policy', description: 'Learn how GenerationsFix uses essential storage technologies and optional analytics on this website.', noIndex: true }
};

export const serviceMetadata = {
  'search-engine-optimization': ['SEO Services in Miami', 'Grow qualified organic traffic with Miami SEO services covering search strategy, content, on-page optimization, authority, and performance reporting.'],
  'local-seo': ['Local SEO Services in Miami', 'Reach nearby customers with Miami local SEO, Google Business Profile guidance, citation consistency, local content, and visibility reporting.'],
  'technical-seo': ['Technical SEO Services', 'Improve crawling, indexing, structured data, site architecture, and Core Web Vitals with a prioritized technical SEO program.'],
  'website-design-development': ['Website Design & Development in Miami', 'Launch a fast, accessible, conversion-focused website with strategy, UX design, responsive development, analytics, and technical SEO foundations.'],
  'google-ads-ppc': ['Google Ads & PPC Management in Miami', 'Capture high-intent demand with Google Ads strategy, keyword research, campaign management, creative testing, and conversion reporting.'],
  'social-media-marketing': ['Social Media Marketing in Miami', 'Build brand relevance and demand with a focused social media strategy, channel planning, creative campaigns, and performance insights.'],
  'social-media-management': ['Social Media Management Services', 'Stay consistent across social channels with editorial planning, publishing workflows, community guidance, and monthly performance insights.'],
  'facebook-instagram-advertising': ['Facebook & Instagram Advertising', 'Generate demand through creative-first Meta advertising with audience strategy, campaign management, testing, optimization, and funnel reporting.'],
  'content-marketing': ['Content Marketing Services', 'Turn business expertise into useful search and social content with a focused strategy, editorial roadmap, production briefs, and distribution plan.'],
  'email-marketing': ['Email Marketing Services', 'Nurture prospects and customers with lifecycle strategy, campaign planning, responsive email templates, automation, and performance analysis.'],
  'branding-creative-design': ['Branding & Creative Design in Miami', 'Build a distinctive, consistent brand through positioning, visual direction, creative systems, campaign design, and practical usage guidance.'],
  'lead-generation': ['Lead Generation Services in Miami', 'Create a measurable lead generation system connecting offers, acquisition channels, conversion journeys, qualification, follow-up, and attribution.'],
  'conversion-rate-optimization': ['Conversion Rate Optimization Services', 'Turn more website traffic into qualified enquiries through journey analysis, UX improvements, testing roadmaps, and conversion measurement.'],
  'reputation-management': ['Online Reputation Management', 'Strengthen customer trust with reputation audits, review workflows, response guidance, feedback systems, and sentiment reporting.'],
  'marketing-automation': ['Marketing Automation Services', 'Connect lead capture, customer data, routing, follow-up, and reporting through reliable, human-centered marketing automation.'],
  'digital-strategy-consulting': ['Digital Strategy Consulting in Miami', 'Align positioning, channels, technology, operations, and measurement with a practical digital growth audit and 90-day roadmap.']
};

export const staticPrerenderPaths = Object.keys(pageMetadata);
export const indexablePaths = Object.entries(pageMetadata).filter(([, value]) => !value.noIndex).map(([path]) => path);
export function getServiceMetadata(slug) { const [title, description] = serviceMetadata[slug] || []; return title ? { title, description } : null; }
export function getMetadata(pathname) { if (pageMetadata[pathname]) return pageMetadata[pathname]; if (pathname.startsWith('/services/')) return getServiceMetadata(pathname.split('/')[2]); return null; }
export function siteOrigin() { const configured = typeof import.meta !== 'undefined' && import.meta.env?.VITE_CANONICAL_URL; return String(configured || SITE.origin).replace(/\/$/, ''); }
export function absoluteUrl(path = '/') { if (/^https?:\/\//i.test(path)) return path; const normalized = path === '/' ? '/' : `/${String(path).replace(/^\/+|\/+$/g, '')}`; return `${siteOrigin()}${normalized}`; }
export function canonicalUrl(path = '/') { if (/^https?:\/\//i.test(path)) return path; if (path === '/') return absoluteUrl('/'); return `${absoluteUrl(path)}/`; }
export function absoluteImage(path = SITE.defaultImage) { return absoluteUrl(path); }
export function organizationSchema() { return { '@context': 'https://schema.org', '@type': ['Organization', 'LocalBusiness'], '@id': absoluteUrl('/#organization'), name: SITE.name, legalName: SITE.legalName, url: absoluteUrl('/'), logo: absoluteUrl('/favicon.svg'), image: absoluteImage(), telephone: SITE.phone, email: SITE.email, priceRange: '$$', address: { '@type': 'PostalAddress', ...SITE.address }, areaServed: [{ '@type': 'City', name: 'Miami' }, { '@type': 'AdministrativeArea', name: 'Miami-Dade County' }, { '@type': 'State', name: 'Florida' }], contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'sales', areaServed: 'US', availableLanguage: 'English' }, hasMap: 'https://www.google.com/maps/search/?api=1&query=821+SW+2nd+St+%2310+Miami+FL+33130' }; }
export function websiteSchema() { return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), url: absoluteUrl('/'), name: SITE.name, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en-US' }; }
export function breadcrumbSchema(pathname, title) {
  if (!pathname || pathname === '/') return null;
  const parts = pathname.split('/').filter(Boolean);
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') }];
  parts.forEach((part, index) => { const path = `/${parts.slice(0, index + 1).join('/')}`; const name = index === parts.length - 1 && title ? title : part.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()); items.push({ '@type': 'ListItem', position: index + 2, name, item: canonicalUrl(path) }); });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}
export function pageSchemas(pathname, title) { if (pathname === '/') return [organizationSchema(), websiteSchema()]; const breadcrumb = breadcrumbSchema(pathname, title); return breadcrumb ? [breadcrumb] : []; }
export function articleSchema({ title, description, path, image, datePublished, dateModified }) { return { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description, mainEntityOfPage: canonicalUrl(path), image: [absoluteImage(image)], datePublished, dateModified: dateModified || datePublished, author: { '@type': 'Organization', name: SITE.name, url: absoluteUrl('/') }, publisher: { '@id': absoluteUrl('/#organization') } }; }
