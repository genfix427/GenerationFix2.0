export const SITE = {
  name: 'GenerationsFix', legalName: 'GenerationsFix', origin: 'https://www.generationsfix.com', locale: 'en_US',
  defaultTitle: 'Miami Digital Marketing Agency | GenerationsFix',
  defaultDescription: 'GenerationsFix is a Miami digital marketing agency helping businesses grow through SEO, web design, paid media, social media, content, and email marketing.',
  defaultImage: '/images/miami-hero.webp',
  defaultImageAlt: 'Miami skyline at blue hour, home of GenerationsFix digital agency',
  phone: '+17865056525', email: 'support@generationsfix.com',
  address: { streetAddress: '915 NW 1st Avenue T604', addressLocality: 'Miami', addressRegion: 'FL', postalCode: '33136', addressCountry: 'US' }
};

export const pageMetadata = {
  '/': { title: 'Miami Digital Marketing Agency', description: SITE.defaultDescription, image: '/images/miami-hero.webp', keywords: ['Miami digital marketing agency', 'digital marketing agency in Miami', 'digital marketing agency Miami', 'best digital marketing agency in Miami', 'full service digital marketing agency', 'digital marketing agency services', 'digital marketing services'] },
  '/services': { title: 'Digital Marketing Services in Miami', description: 'Explore eleven connected digital marketing services from GenerationsFix, including SEO, web development, PPC, social media, email, lead generation, and branding.', image: '/images/performance-marketing.webp' },
  '/about': { title: 'About Our Miami Digital Marketing Agency', description: 'Meet GenerationsFix, an independent Miami digital agency connecting strategy, creative, media, technology, and measurement around business growth.', image: '/images/agency-team.webp' },
  '/industries': { title: 'Digital Marketing Solutions by Industry', description: 'Growth strategy and digital marketing for hospitality, real estate, professional services, health and wellness, home services, retail, and e-commerce.', image: '/images/miami-hospitality.webp' },
  '/work': { title: 'How We Work | Miami Digital Marketing Agency', exactTitle: true, description: 'See how GenerationsFix connects strategy, brand, digital experience, media, technology, and measurement for Miami businesses.', image: '/images/brand-studio.webp' },
  '/pricing': { title: 'Digital Marketing Engagements & Pricing', description: 'Compare GenerationsFix engagement models for focused strategy sprints, ongoing growth partnerships, and embedded cross-channel marketing support.', image: '/images/growth-system.webp' },
  '/blog': { title: 'Digital Marketing & SEO Insights', description: 'Practical insights from GenerationsFix on SEO, paid media, digital experience, social media, content, email, and sustainable growth.', image: '/images/growth-system.webp' },
  '/contact': { title: 'Contact Our Miami Digital Marketing Agency', description: 'Contact GenerationsFix in Miami for SEO, web design, paid media, social media, content, email, and digital growth support. Call +1 (786) 505-6525.', image: '/images/miami-hospitality.webp' },
  '/consultation': { title: 'Free Digital Marketing Consultation', description: 'Book a free digital marketing consultation with GenerationsFix. Share your goals and receive a clear recommendation for your next growth move.', image: '/images/agency-team.webp' },
  '/services/google-ads-ppc': { title: 'Google Ads Agency in Miami | PPC Management | GenerationsFix', exactTitle: true, description: 'Looking for a Google Ads agency in Miami? Get PPC strategy, keyword research, campaign management and conversion tracking from GenerationsFix.', image: '/images/miami-hero.webp', schemaTitle: 'Google Ads & PPC Management in Miami', excludeFromSitemap: true },
  '/sitemap': { title: 'Website Sitemap', description: 'Browse the main pages, digital marketing services, resources, and contact information available on the GenerationsFix website.' },
  '/privacy': { title: 'Privacy Policy', description: 'Read the GenerationsFix privacy policy and learn how website and enquiry information is collected, used, retained, and protected.', noIndex: true },
  '/terms': { title: 'Terms & Conditions', description: 'Read the terms and conditions that govern use of the GenerationsFix website.', noIndex: true },
  '/cookies': { title: 'Cookie Policy', description: 'Learn how GenerationsFix uses essential storage technologies and optional analytics on this website.', noIndex: true }
};

export const serviceMetadata = {
  seo: { title: 'SEO Company Miami', description: 'Grow qualified organic traffic with an SEO company in Miami focused on local SEO, content, technical foundations, authority, and measurable leads.', keywords: ['SEO company Miami', 'SEO agency Miami', 'best SEO company Miami', 'local SEO company Miami', 'SEO services Miami', 'local SEO services Miami', 'SEO company Miami FL'] },
  'website-development': { title: 'Website Development Miami', description: 'Website development in Miami combining custom web design, accessible engineering, ecommerce capability, SEO foundations, and conversion strategy.', keywords: ['Website development Miami', 'web design agency Miami', 'web development company Miami', 'web design Miami', 'website design company Miami', 'custom website development Miami', 'ecommerce website development Miami'] },
  ppc: { title: 'PPC Agency Miami', description: 'A Miami PPC agency for Google Ads, paid search, ecommerce campaigns, creative testing, landing-page alignment, and conversion-focused reporting.', keywords: ['PPC agency Miami', 'Google Ads agency Miami', 'paid advertising agency Miami', 'PPC agency Miami FL', 'ecommerce PPC agency Miami', 'top PPC agency Miami'] },
  'social-media-marketing': { title: 'Social Media Marketing Miami', description: 'Social media marketing in Miami connecting channel strategy, purposeful creative, campaign planning, audience growth, and measurable performance.', keywords: ['Social media marketing Miami', 'social media marketing Miami FL', 'social media marketing services Miami', 'social media agency Miami', 'social media management Miami'] },
  'email-marketing': { title: 'Email Marketing Agency Miami', description: 'A Miami email marketing agency for lifecycle strategy, campaigns, automation, responsive templates, testing, and performance reporting.', keywords: ['Email marketing agency Miami', 'email marketing services Miami', 'automated email marketing services Miami', 'email marketing agency Miami FL'] },
  'lead-generation': { title: 'Lead Generation Agency Miami', description: 'A Miami lead generation agency connecting search, paid media, landing pages, offers, qualification, follow-up, and attribution to produce opportunities.', keywords: ['Lead generation agency Miami', 'lead generation company Miami', 'B2B lead generation Miami', 'lead generation services Miami', 'digital marketing for small business Miami'] },
  branding: { title: 'Branding Agency Miami', description: 'A Miami branding agency creating positioning, messaging, brand identity design, visual systems, guidelines, and practical rollout direction.', keywords: ['Branding agency Miami', 'brand identity design Miami', 'branding services Miami', 'brand development agency Miami'] },
  'technical-seo': { title: 'Technical SEO Services', description: 'Improve crawling, indexing, structured data, site architecture, and Core Web Vitals with a prioritized technical SEO program.' },
  'social-media-management': { title: 'Social Media Management Services', description: 'Stay consistent across social channels with editorial planning, publishing workflows, community guidance, and monthly performance insights.' },
  'facebook-instagram-advertising': { title: 'Facebook & Instagram Advertising', description: 'Generate demand through creative-first Meta advertising with audience strategy, campaign management, testing, optimization, and funnel reporting.' },
  'content-marketing': { title: 'Content Marketing Services', description: 'Turn business expertise into useful search and social content with a focused strategy, editorial roadmap, production briefs, and distribution plan.' }
};

export const staticPrerenderPaths = Object.keys(pageMetadata);
export const indexablePaths = Object.entries(pageMetadata).filter(([, value]) => !value.noIndex && !value.excludeFromSitemap).map(([path]) => path);
export function getServiceMetadata(slug) { return serviceMetadata[slug] || null; }
export function getMetadata(pathname) { if (pageMetadata[pathname]) return pageMetadata[pathname]; if (pathname.startsWith('/services/')) return getServiceMetadata(pathname.split('/')[2]); return null; }
export function siteOrigin() { const configured = typeof import.meta !== 'undefined' && import.meta.env?.VITE_CANONICAL_URL; return String(configured || SITE.origin).replace(/\/$/, ''); }
export function absoluteUrl(path = '/') { if (/^https?:\/\//i.test(path)) return path; const normalized = path === '/' ? '/' : `/${String(path).replace(/^\/+|\/+$/g, '')}`; return `${siteOrigin()}${normalized}`; }
export function canonicalUrl(path = '/') { if (/^https?:\/\//i.test(path)) return path; if (path === '/') return absoluteUrl('/'); return `${absoluteUrl(path)}/`; }
export function absoluteImage(path = SITE.defaultImage) { return absoluteUrl(path); }
export function organizationSchema() { return { '@context': 'https://schema.org', '@type': ['Organization', 'LocalBusiness'], '@id': absoluteUrl('/#organization'), name: SITE.name, legalName: SITE.legalName, url: absoluteUrl('/'), logo: absoluteUrl('/favicon.svg'), image: absoluteImage(), telephone: SITE.phone, email: SITE.email, priceRange: '$$', address: { '@type': 'PostalAddress', ...SITE.address }, areaServed: [{ '@type': 'City', name: 'Miami' }, { '@type': 'AdministrativeArea', name: 'Miami-Dade County' }, { '@type': 'State', name: 'Florida' }], contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'sales', areaServed: 'US', availableLanguage: 'English' }, hasMap: 'https://www.google.com/maps/search/?api=1&query=915+NW+1st+Avenue+T604+Miami+FL+33136' }; }
export function websiteSchema() { return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': absoluteUrl('/#website'), url: absoluteUrl('/'), name: SITE.name, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en-US' }; }
export function breadcrumbSchema(pathname, title) {
  if (!pathname || pathname === '/') return null;
  const parts = pathname.split('/').filter(Boolean);
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') }];
  parts.forEach((part, index) => { const path = `/${parts.slice(0, index + 1).join('/')}`; const name = index === parts.length - 1 && title ? title : part.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()); items.push({ '@type': 'ListItem', position: index + 2, name, item: canonicalUrl(path) }); });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}
export function marketingServiceSchema(pathname, metadata) { return { '@context': 'https://schema.org', '@type': 'Service', name: metadata.title, description: metadata.description, url: canonicalUrl(pathname), serviceType: metadata.title, provider: { '@id': absoluteUrl('/#organization') }, areaServed: [{ '@type': 'City', name: 'Miami' }, { '@type': 'AdministrativeArea', name: 'Miami-Dade County' }, { '@type': 'State', name: 'Florida' }] }; }
export function webPageSchema(pathname, metadata, type = 'WebPage') { return { '@context': 'https://schema.org', '@type': type, '@id': `${canonicalUrl(pathname)}#webpage`, url: canonicalUrl(pathname), name: metadata.title, description: metadata.description, isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en-US' }; }
export function pageSchemas(pathname, title) {
  if (pathname === '/') return [organizationSchema(), websiteSchema()];
  const metadata = getMetadata(pathname);
  const breadcrumb = breadcrumbSchema(pathname, metadata?.schemaTitle || title);
  const service = pathname.startsWith('/services/') ? getServiceMetadata(pathname.split('/')[2]) : null;
  const pageType = pathname === '/about' ? 'AboutPage' : pathname === '/contact' ? 'ContactPage' : null;
  return [breadcrumb, service && marketingServiceSchema(pathname, service), pageType && metadata && webPageSchema(pathname, metadata, pageType)].filter(Boolean);
}
export function articleSchema({ title, description, path, image, datePublished, dateModified, author }) { return { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title, description, mainEntityOfPage: canonicalUrl(path), image: [absoluteImage(image)], datePublished, dateModified: dateModified || datePublished, author: author?.name ? { '@type': 'Person', name: author.name, jobTitle: author.jobTitle || undefined, worksFor: { '@id': absoluteUrl('/#organization') } } : { '@type': 'Organization', name: SITE.name, url: absoluteUrl('/') }, publisher: { '@id': absoluteUrl('/#organization') }, inLanguage: 'en-US' }; }
