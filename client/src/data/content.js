import {
  Search, MapPin, Wrench, Code2, MousePointerClick, Share2, CalendarHeart,
  Instagram, FileText, Mail, Palette, Magnet, Gauge, Star, Workflow, Compass
} from 'lucide-react';

export const services = [
  { slug: 'search-engine-optimization', title: 'Search Engine Optimization', short: 'Build durable organic visibility with search strategy grounded in intent, content, and authority.', icon: Search, category: 'Organic Growth', deliverables: ['Search opportunity map', 'On-page optimization', 'Authority roadmap', 'Monthly performance review'] },
  { slug: 'local-seo', title: 'Local SEO', short: 'Make your business easier to discover across Miami-area and high-intent local searches.', icon: MapPin, category: 'Organic Growth', deliverables: ['Local visibility audit', 'Profile optimization', 'Citation consistency', 'Local content plan'] },
  { slug: 'technical-seo', title: 'Technical SEO', short: 'Remove crawl, indexing, performance, and structured-data barriers that hold growth back.', icon: Wrench, category: 'Organic Growth', deliverables: ['Technical audit', 'Prioritized remediation', 'Schema guidance', 'Core Web Vitals plan'] },
  { slug: 'website-design-development', title: 'Website Design & Development', short: 'High-converting, accessible digital experiences built for credibility, speed, and growth.', icon: Code2, category: 'Digital Experience', deliverables: ['UX strategy', 'Responsive interface', 'Conversion architecture', 'Analytics-ready launch'] },
  { slug: 'google-ads-ppc', title: 'Google Ads & PPC', short: 'Capture active demand with disciplined targeting, creative testing, and clear attribution.', icon: MousePointerClick, category: 'Paid Growth', deliverables: ['Account architecture', 'Keyword strategy', 'Ad creative', 'Conversion reporting'] },
  { slug: 'social-media-marketing', title: 'Social Media Marketing', short: 'Build relevance through channel strategy, purposeful creative, and audience learning.', icon: Share2, category: 'Social', deliverables: ['Channel strategy', 'Content pillars', 'Campaign concepts', 'Performance review'] },
  { slug: 'social-media-management', title: 'Social Media Management', short: 'Consistent planning, publishing, and community stewardship without losing your brand voice.', icon: CalendarHeart, category: 'Social', deliverables: ['Editorial calendar', 'Publishing workflow', 'Community guidance', 'Monthly insights'] },
  { slug: 'facebook-instagram-advertising', title: 'Facebook & Instagram Ads', short: 'Creative-first paid social campaigns designed around the full customer journey.', icon: Instagram, category: 'Paid Growth', deliverables: ['Audience strategy', 'Creative testing', 'Campaign management', 'Funnel reporting'] },
  { slug: 'content-marketing', title: 'Content Marketing', short: 'Turn expertise into useful content that earns attention and supports buying decisions.', icon: FileText, category: 'Content', deliverables: ['Content strategy', 'Editorial roadmap', 'Production briefs', 'Distribution plan'] },
  { slug: 'email-marketing', title: 'Email Marketing', short: 'Lifecycle email programs that nurture trust and turn attention into repeatable revenue.', icon: Mail, category: 'Lifecycle', deliverables: ['Lifecycle map', 'Campaign planning', 'Template system', 'Performance analysis'] },
  { slug: 'branding-creative-design', title: 'Branding & Creative Design', short: 'A clear visual and verbal system that helps your business look as strong as it operates.', icon: Palette, category: 'Creative', deliverables: ['Brand direction', 'Visual language', 'Creative toolkit', 'Usage guidance'] },
  { slug: 'lead-generation', title: 'Lead Generation', short: 'Connect channels, offers, and follow-up into a measurable opportunity engine.', icon: Magnet, category: 'Growth Systems', deliverables: ['Offer strategy', 'Acquisition funnel', 'Lead qualification', 'Attribution plan'] },
  { slug: 'conversion-rate-optimization', title: 'Conversion Rate Optimization', short: 'Improve how existing traffic moves from curiosity to qualified action.', icon: Gauge, category: 'Digital Experience', deliverables: ['Journey analysis', 'Experiment roadmap', 'UX recommendations', 'Learning reports'] },
  { slug: 'reputation-management', title: 'Reputation Management', short: 'Build a thoughtful system for customer feedback, reviews, and brand trust.', icon: Star, category: 'Brand Trust', deliverables: ['Reputation audit', 'Review workflow', 'Response guidance', 'Sentiment reporting'] },
  { slug: 'marketing-automation', title: 'Marketing Automation', short: 'Connect customer signals, workflows, and teams with reliable, human-centered automation.', icon: Workflow, category: 'Growth Systems', deliverables: ['Workflow design', 'Platform configuration', 'Lead routing', 'Measurement framework'] },
  { slug: 'digital-strategy-consulting', title: 'Digital Strategy Consulting', short: 'A practical growth plan that aligns positioning, channels, operations, and measurement.', icon: Compass, category: 'Strategy', deliverables: ['Growth audit', 'Opportunity model', '90-day roadmap', 'Leadership workshop'] }
];

export const industries = ['Hospitality & Tourism', 'Real Estate', 'Professional Services', 'Health & Wellness', 'Home Services', 'Retail & E-commerce'];

export const process = [
  ['Discover', 'We learn how the business makes money, what customers value, and where momentum stalls.'],
  ['Focus', 'We prioritize the few opportunities most likely to create a meaningful commercial result.'],
  ['Build', 'Strategy, creative, media, and technology move together in one accountable workflow.'],
  ['Learn', 'Clear measurement turns every launch into insight for the next growth decision.']
];
