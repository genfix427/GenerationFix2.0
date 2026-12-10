import {
  Search, Wrench, Code2, MousePointerClick, Share2, CalendarHeart,
  Instagram, FileText, Mail
} from 'lucide-react';

export const services = [
  { slug: 'search-engine-optimization', title: 'Search Engine Optimization', short: 'Build durable organic visibility with search strategy grounded in intent, content, and authority.', icon: Search, category: 'Organic Growth', deliverables: ['Search opportunity map', 'On-page optimization', 'Authority roadmap', 'Monthly performance review'] },
  { slug: 'technical-seo', title: 'Technical SEO', short: 'Remove crawl, indexing, performance, and structured-data barriers that hold growth back.', icon: Wrench, category: 'Organic Growth', deliverables: ['Technical audit', 'Prioritized remediation', 'Schema guidance', 'Core Web Vitals plan'] },
  { slug: 'website-design-development', title: 'Website Design & Development', short: 'High-converting, accessible digital experiences built for credibility, speed, and growth.', icon: Code2, category: 'Digital Experience', deliverables: ['UX strategy', 'Responsive interface', 'Conversion architecture', 'Analytics-ready launch'] },
  { slug: 'google-ads-ppc', title: 'Google Ads & PPC', short: 'Capture active demand with disciplined targeting, creative testing, and clear attribution.', icon: MousePointerClick, category: 'Paid Growth', deliverables: ['Account architecture', 'Keyword strategy', 'Ad creative', 'Conversion reporting'] },
  { slug: 'social-media-marketing', title: 'Social Media Marketing', short: 'Build relevance through channel strategy, purposeful creative, and audience learning.', icon: Share2, category: 'Social', deliverables: ['Channel strategy', 'Content pillars', 'Campaign concepts', 'Performance review'] },
  { slug: 'social-media-management', title: 'Social Media Management', short: 'Consistent planning, publishing, and community stewardship without losing your brand voice.', icon: CalendarHeart, category: 'Social', deliverables: ['Editorial calendar', 'Publishing workflow', 'Community guidance', 'Monthly insights'] },
  { slug: 'facebook-instagram-advertising', title: 'Facebook & Instagram Ads', short: 'Creative-first paid social campaigns designed around the full customer journey.', icon: Instagram, category: 'Paid Growth', deliverables: ['Audience strategy', 'Creative testing', 'Campaign management', 'Funnel reporting'] },
  { slug: 'content-marketing', title: 'Content Marketing', short: 'Turn expertise into useful content that earns attention and supports buying decisions.', icon: FileText, category: 'Content', deliverables: ['Content strategy', 'Editorial roadmap', 'Production briefs', 'Distribution plan'] },
  { slug: 'email-marketing', title: 'Email Marketing', short: 'Lifecycle email programs that nurture trust and turn attention into repeatable revenue.', icon: Mail, category: 'Lifecycle', deliverables: ['Lifecycle map', 'Campaign planning', 'Template system', 'Performance analysis'] }
];

export const industries = ['Hospitality & Tourism', 'Real Estate', 'Professional Services', 'Health & Wellness', 'Home Services', 'Retail & E-commerce'];

export const process = [
  ['Discover', 'We learn how the business makes money, what customers value, and where momentum stalls.'],
  ['Focus', 'We prioritize the few opportunities most likely to create a meaningful commercial result.'],
  ['Build', 'Strategy, creative, media, and technology move together in one accountable workflow.'],
  ['Learn', 'Clear measurement turns every launch into insight for the next growth decision.']
];
