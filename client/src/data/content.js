import {
  Search, Wrench, Code2, MousePointerClick, Share2, CalendarHeart,
  Instagram, FileText, Mail, Target, Palette
} from 'lucide-react';

export const services = [
  {
    slug: 'seo', title: 'SEO Services', h1: 'SEO Company Miami', processHeading: 'A practical SEO strategy built for sustainable growth.',
    short: 'Build durable organic visibility with Miami SEO strategy grounded in intent, content, local discovery, and authority.', icon: Search, category: 'Organic Growth',
    deliverables: ['Search opportunity map', 'Local and on-page optimization', 'Authority roadmap', 'Monthly performance review'],
    seoContent: { eyebrow: 'Miami SEO expertise', heading: 'SEO services Miami businesses can measure.', paragraphs: ['GenerationsFix is an SEO agency serving Miami companies that need qualified search visibility, stronger local discovery, and a practical path from rankings to enquiries.', 'Our local SEO services help Miami businesses improve relevance across priority service pages, Google Business Profile signals, technical foundations, useful content, and trusted local authority.'] },
    relatedLinks: [{ slug: 'website-development', label: 'Professional website development', before: 'Support search visibility with ', after: ' that gives qualified visitors a fast, credible path to action.' }, { slug: 'ppc', label: 'PPC advertising services', before: 'Pair long-term organic growth with ', after: ' when the business also needs immediate demand capture and measurable testing.' }]
  },
  {
    slug: 'website-development', title: 'Website Development', h1: 'Website Development Miami', processHeading: 'A website development process built around your business.',
    short: 'Custom, accessible digital experiences designed for credibility, speed, search visibility, and qualified lead generation.', icon: Code2, category: 'Digital Experience',
    deliverables: ['UX and conversion strategy', 'Responsive web design', 'Custom website development', 'Analytics-ready launch'],
    seoContent: { eyebrow: 'Miami web design and development', heading: 'Custom website development Miami businesses can grow with.', paragraphs: ['Our Miami web development team combines strategy, web design, engineering, analytics, accessibility, and technical SEO in one accountable engagement.', 'Whether you need a website design company for a service business or ecommerce website development in Miami, the work is shaped around customer trust and measurable action.'] },
    relatedLinks: [{ slug: 'seo', label: 'SEO optimization services', before: 'Build discoverability into the experience from the beginning with ', after: ' aligned to the site architecture, content, speed, and local search opportunity.' }]
  },
  {
    slug: 'ppc', title: 'PPC & Google Ads', h1: 'PPC Agency Miami', processHeading: 'A paid advertising strategy focused on profitable growth.',
    short: 'Capture active demand with disciplined Google Ads targeting, creative testing, landing-page alignment, and clear attribution.', icon: MousePointerClick, category: 'Paid Growth',
    deliverables: ['Account architecture', 'Keyword and audience strategy', 'Ad creative testing', 'Conversion reporting'],
    seoContent: { eyebrow: 'Miami paid media', heading: 'Google Ads management built around profitable demand.', paragraphs: ['GenerationsFix is a Google Ads agency for Miami businesses that need focused search, shopping, display, or remarketing campaigns tied to real conversion data.', 'Our paid advertising approach combines PPC strategy, ecommerce campaign planning, creative testing, budget control, and landing-page learning instead of optimizing for clicks alone.'] },
    relatedLinks: [{ slug: 'lead-generation', label: 'Lead generation services', before: 'Turn paid traffic into a more accountable opportunity pipeline with ', after: ' that connect offers, landing pages, qualification, and follow-up.' }]
  },
  {
    slug: 'social-media-marketing', title: 'Social Media Marketing', h1: 'Social Media Marketing Miami', processHeading: 'A social media strategy built around your audience.',
    short: 'Build local relevance and demand through channel strategy, purposeful creative, paid amplification, and audience learning.', icon: Share2, category: 'Social',
    deliverables: ['Channel strategy', 'Content pillars', 'Campaign concepts', 'Performance review'],
    seoContent: { eyebrow: 'Miami social strategy', heading: 'Social media marketing services Miami brands can use with purpose.', paragraphs: ['Our social media agency helps Miami businesses connect positioning, content, campaigns, and measurement across the channels their customers actually use.', 'For companies that also need social media management in Miami, we can connect strategy with editorial planning, publishing workflows, and ongoing performance learning.'] },
    relatedLinks: [{ slug: 'email-marketing', label: 'Email marketing services', before: 'Keep the relationship moving after social discovery with ', after: ' designed for useful follow-up, nurturing, retention, and repeat business.' }]
  },
  {
    slug: 'email-marketing', title: 'Email Marketing', h1: 'Email Marketing Agency Miami', processHeading: 'An email marketing system designed to build customer relationships.',
    short: 'Lifecycle email programs that nurture trust, automate useful follow-up, and turn attention into repeatable revenue.', icon: Mail, category: 'Lifecycle',
    deliverables: ['Lifecycle map', 'Campaign planning', 'Automation workflows', 'Performance analysis'],
    seoContent: { eyebrow: 'Miami lifecycle marketing', heading: 'Email marketing services Miami businesses can build on.', paragraphs: ['GenerationsFix plans email campaigns around the customer journey, from first enquiry and lead nurturing to retention, reactivation, and repeat purchase.', 'Our automated email marketing services connect segmentation, useful messaging, responsive templates, workflows, testing, and reporting without losing the human voice of your brand.'] }
  },
  {
    slug: 'lead-generation', title: 'Lead Generation', h1: 'Lead Generation Agency Miami', processHeading: 'A lead generation process focused on qualified opportunities.',
    short: 'Connect search, paid media, landing experiences, offers, and follow-up into a measurable opportunity engine.', icon: Target, category: 'Demand Generation',
    deliverables: ['Demand and offer strategy', 'Campaign and landing-page system', 'Lead qualification journey', 'Attribution reporting'],
    seoContent: { eyebrow: 'Miami demand generation', heading: 'Lead generation services Miami teams can connect to revenue.', paragraphs: ['We help service companies and B2B teams build lead generation around clear audience intent, credible offers, conversion-focused experiences, and accountable follow-up.', 'For small businesses in Miami, digital marketing works best when every channel supports one measurable path from discovery to a qualified sales conversation.'] }
  },
  {
    slug: 'branding', title: 'Branding', h1: 'Branding Agency Miami', processHeading: 'A brand strategy process built around your identity.',
    short: 'Create a clear brand identity and verbal system that helps your Miami business look as strong as it operates.', icon: Palette, category: 'Brand Strategy',
    deliverables: ['Positioning and messaging', 'Visual identity system', 'Brand guidelines', 'Digital rollout direction'],
    seoContent: { eyebrow: 'Miami brand development', heading: 'Branding services Miami businesses can use consistently.', paragraphs: ['GenerationsFix connects business positioning, customer insight, verbal identity, and visual design into a brand system built for practical use.', 'From brand identity design to a complete identity refresh, our Miami team creates the guidance and assets needed for websites, campaigns, content, and customer touchpoints.'] }
  },
  {
    slug: 'technical-seo', title: 'Technical SEO', processHeading: 'A technical SEO process built for measurable growth.',
    short: 'Remove crawl, indexing, performance, and structured-data barriers that hold growth back.', icon: Wrench, category: 'Organic Growth',
    deliverables: ['Technical audit', 'Prioritized remediation', 'Schema guidance', 'Core Web Vitals plan']
  },
  {
    slug: 'social-media-management', title: 'Social Media Management', processHeading: 'A consistent social media management process.',
    short: 'Consistent planning, publishing, and community stewardship without losing your brand voice.', icon: CalendarHeart, category: 'Social',
    deliverables: ['Editorial calendar', 'Publishing workflow', 'Community guidance', 'Monthly insights']
  },
  {
    slug: 'facebook-instagram-advertising', title: 'Facebook & Instagram Ads', processHeading: 'A Meta advertising strategy built to generate demand.',
    short: 'Creative-first paid social campaigns designed around the full customer journey.', icon: Instagram, category: 'Paid Growth',
    deliverables: ['Audience strategy', 'Creative testing', 'Campaign management', 'Funnel reporting']
  },
  {
    slug: 'content-marketing', title: 'Content Marketing', processHeading: 'A content strategy designed to build trust and visibility.',
    short: 'Turn expertise into useful content that earns attention and supports buying decisions.', icon: FileText, category: 'Content',
    deliverables: ['Content strategy', 'Editorial roadmap', 'Production briefs', 'Distribution plan']
  }
];

export const legacyServicePages = {
  'google-ads-ppc': {
    slug: 'google-ads-ppc', title: 'Google Ads & PPC', processHeading: 'A practical system, not a disconnected set of tasks.',
    short: 'Capture active demand with disciplined targeting, creative testing, and clear attribution.', icon: MousePointerClick, category: 'Paid Growth',
    deliverables: ['Account architecture', 'Keyword strategy', 'Ad creative', 'Conversion reporting'],
    image: '/images/brand-studio.webp', seoImage: '/images/miami-hero.webp'
  }
};

export function getServiceContent(slug) {
  return services.find((service) => service.slug === slug) || legacyServicePages[slug] || null;
}

export const industries = ['Hospitality & Tourism', 'Real Estate', 'Professional Services', 'Health & Wellness', 'Home Services', 'Retail & E-commerce'];

export const process = [
  ['Discover', 'We learn how the business makes money, what customers value, and where momentum stalls.'],
  ['Focus', 'We prioritize the few opportunities most likely to create a meaningful commercial result.'],
  ['Build', 'Strategy, creative, media, and technology move together in one accountable workflow.'],
  ['Learn', 'Clear measurement turns every launch into insight for the next growth decision.']
];
