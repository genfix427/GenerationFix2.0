import {
  Search, Wrench, Code2, MousePointerClick, Share2, CalendarHeart,
  Instagram, FileText, Mail, Target, Palette
} from 'lucide-react';

export const services = [
  {
    slug: 'seo', title: 'SEO Services', h1: 'SEO Company Miami', processHeading: 'A practical SEO strategy built for sustainable growth.',
    short: 'Earn qualified organic visibility through technical SEO, useful content, local search and trusted authority.', icon: Search, category: 'Organic Growth',
    deliverables: ['Search opportunity map', 'Local and on-page optimization', 'Content and authority roadmap', 'Monthly performance review'],
    marketLens: 'Miami search behavior changes by neighborhood, language, industry and intent. We build local relevance for South Florida while creating a foundation that can support growth across the U.S.',
    seoContent: { eyebrow: 'Miami SEO expertise', heading: 'SEO built around how customers actually search.', paragraphs: ['GenerationsFix helps Miami businesses improve visibility for the searches that can lead to a call, visit or qualified inquiry. We begin with customer intent and business priorities instead of chasing rankings that have no commercial value.', 'Our SEO work connects site structure, Google Business Profile signals, useful service content, technical health and credible authority. Every recommendation has a clear purpose and a practical way to measure progress.'] },
    engagementIntro: 'We begin with the searches your customers use and the actions you want them to take. The plan then addresses the technical, local and content priorities that can make the greatest difference.',
    howWeWork: 'We audit the current search experience, establish a realistic baseline and prioritize work by impact. Reporting explains what changed, what users did and what the next decision should be.',
    outcomes: ['Reach more relevant local searches', 'Improve key service-page visibility', 'Turn organic visits into qualified inquiries', 'Build an SEO foundation that lasts'],
    relatedLinks: [{ slug: 'website-development', label: 'Professional website development', before: 'Support search visibility with ', after: ' that gives qualified visitors a fast and credible path to action.' }, { slug: 'ppc', label: 'PPC advertising services', before: 'Pair long-term organic growth with ', after: ' when the business also needs immediate demand capture and faster testing.' }]
  },
  {
    slug: 'website-development', title: 'Website Development', h1: 'Website Development Miami', processHeading: 'A website development process built around your business.',
    short: 'Create a fast, accessible website that explains your value clearly and turns qualified visits into action.', icon: Code2, category: 'Digital Experience',
    deliverables: ['UX and conversion strategy', 'Responsive web design', 'Custom website development', 'Analytics-ready launch'],
    marketLens: 'Miami customers often compare businesses on a phone before they ever call or visit. Your website needs to load quickly, communicate trust and make the next step obvious for local and national audiences.',
    seoContent: { eyebrow: 'Miami web design and development', heading: 'A website that supports real business decisions.', paragraphs: ['We plan the website around the questions customers ask, the proof they need and the action the business wants them to take. Clear information architecture and purposeful design make the experience easier to understand and easier to use.', 'Our Miami web development work brings strategy, responsive design, accessible engineering, analytics and technical SEO into one build. Service websites and e-commerce experiences are shaped around credibility, performance and maintainability.'] },
    engagementIntro: 'We translate business goals and customer needs into a clear site plan before design or development begins. That keeps the build focused and reduces costly revisions later.',
    howWeWork: 'The process moves through discovery, content structure, interface design, development and quality assurance. You review meaningful milestones and receive a site your team can manage with confidence.',
    outcomes: ['Explain your offer more clearly', 'Build trust on every screen size', 'Create stronger paths to conversion', 'Launch with search and analytics foundations'],
    relatedLinks: [{ slug: 'seo', label: 'SEO optimization services', before: 'Build discoverability into the experience from the beginning with ', after: ' aligned to site architecture, content, speed and local search demand.' }]
  },
  {
    slug: 'ppc', title: 'PPC & Google Ads', h1: 'PPC Agency Miami', processHeading: 'A paid advertising strategy focused on profitable growth.',
    short: 'Capture high-intent demand with focused Google Ads campaigns, useful landing pages and reliable conversion data.', icon: MousePointerClick, category: 'Paid Growth',
    deliverables: ['Account and campaign architecture', 'Keyword and audience strategy', 'Ad and landing-page testing', 'Conversion and budget reporting'],
    marketLens: 'Paid search in Miami can be highly competitive and location intent changes quickly. We control geography, search terms, schedules and conversion signals so budget is directed toward real opportunities.',
    seoContent: { eyebrow: 'Miami paid media', heading: 'Google Ads management tied to qualified demand.', paragraphs: ['GenerationsFix plans paid search around the products or services that matter most to the business. Campaign structure, keywords and negative keywords are designed to reduce wasted spend and make performance easier to understand.', 'We connect ads with relevant landing pages and dependable conversion tracking. Testing focuses on the message, audience and experience that produce valuable actions rather than clicks alone.'] },
    engagementIntro: 'We review demand, economics and the current conversion path before recommending channels or budget. The account is then structured around clear priorities and measurable customer actions.',
    howWeWork: 'Search terms, ads, landing pages and conversion quality are reviewed together. Budget shifts are based on useful evidence while reporting shows where leads came from and what they cost.',
    outcomes: ['Capture more high-intent searches', 'Reduce irrelevant clicks and wasted spend', 'Improve landing-page conversion', 'Understand cost per qualified opportunity'],
    relatedLinks: [{ slug: 'lead-generation', label: 'Lead generation services', before: 'Turn paid traffic into a more accountable pipeline with ', after: ' that connect offers, landing pages, qualification and follow-up.' }]
  },
  {
    slug: 'social-media-marketing', title: 'Social Media Marketing', h1: 'Social Media Marketing Miami', processHeading: 'A social media strategy built around your audience.',
    short: 'Use social channels with a clear purpose through audience insight, relevant creative and measurable campaigns.', icon: Share2, category: 'Social',
    deliverables: ['Audience and channel strategy', 'Content themes and campaign concepts', 'Paid amplification plan', 'Performance review'],
    marketLens: 'Miami is visual, multicultural and shaped by fast-moving local communities. Social strategy should reflect the people you want to reach without relying on generic trends or forced local references.',
    seoContent: { eyebrow: 'Miami social strategy', heading: 'Social media that earns attention for the right reason.', paragraphs: ['We help businesses decide who they need to reach, what that audience values and which channels deserve attention. A focused plan makes content more consistent and gives every post or campaign a job to do.', 'Organic content, paid distribution and audience learning work together. Performance is judged by meaningful signals such as qualified traffic, inquiries and customer response instead of surface-level engagement alone.'] },
    engagementIntro: 'We define the audience, channel role and message before building a calendar. This creates a practical system that fits the brand and the team responsible for maintaining it.',
    howWeWork: 'Campaigns are planned around customer questions, business moments and creative themes. Regular reviews show which messages connect and where the next round should improve.',
    outcomes: ['Create a consistent brand presence', 'Reach more relevant audiences', 'Connect content to customer action', 'Learn which messages deserve investment'],
    relatedLinks: [{ slug: 'email-marketing', label: 'Email marketing services', before: 'Continue the relationship after social discovery with ', after: ' designed for useful follow-up, nurturing, retention and repeat business.' }]
  },
  {
    slug: 'email-marketing', title: 'Email Marketing', h1: 'Email Marketing Agency Miami', processHeading: 'An email marketing system designed to build customer relationships.',
    short: 'Turn customer interest into useful follow-up, stronger retention and repeatable revenue with thoughtful email.', icon: Mail, category: 'Lifecycle',
    deliverables: ['Customer lifecycle map', 'Campaign and content plan', 'Automation workflows', 'Testing and performance analysis'],
    marketLens: 'Miami businesses often depend on relationships, referrals and repeat customers. Email creates a direct channel for timely follow-up while supporting customers across the U.S.',
    seoContent: { eyebrow: 'Miami lifecycle marketing', heading: 'Email that helps customers take the next step.', paragraphs: ['We plan email around real moments in the customer journey: a new inquiry, an unfinished purchase, a first visit, a renewal or a reason to return. Each message should be useful and easy to understand.', 'Segmentation, responsive templates, automation and testing help the program scale without losing the voice of the brand. Reporting focuses on engagement, conversions and customer value.'] },
    engagementIntro: 'We map the customer journey and identify where a timely message can remove friction or strengthen the relationship. The program starts with the moments most likely to matter.',
    howWeWork: 'Campaigns and automated flows are written, designed, tested and measured as one system. Learning from each send improves the next message and the wider customer experience.',
    outcomes: ['Respond to leads more consistently', 'Nurture customers without generic blasts', 'Support retention and repeat purchases', 'Measure revenue influenced by email']
  },
  {
    slug: 'lead-generation', title: 'Lead Generation', h1: 'Lead Generation Agency Miami', processHeading: 'A lead generation process focused on qualified opportunities.',
    short: 'Connect demand, offers, landing pages and follow-up into a lead system your sales team can use.', icon: Target, category: 'Demand Generation',
    deliverables: ['Audience and offer strategy', 'Campaign and landing-page system', 'Lead qualification journey', 'Attribution and pipeline reporting'],
    marketLens: 'Miami service companies compete for attention across search, social media, referrals and local reputation. We connect those signals into one path while supporting regional or national expansion.',
    seoContent: { eyebrow: 'Miami demand generation', heading: 'Lead generation built around sales-ready conversations.', paragraphs: ['More form submissions do not automatically create more revenue. We focus on the audience, problem and offer that can produce a useful conversation for both the prospect and the sales team.', 'Campaigns, landing pages, qualification and follow-up are planned together. This makes it easier to understand where opportunities come from and where good prospects lose momentum.'] },
    engagementIntro: 'We define what a qualified lead means for your business before choosing channels. That definition guides the offer, form, routing and measurement plan.',
    howWeWork: 'We test demand sources and conversion paths while monitoring lead quality with your team. The goal is a repeatable system that improves from inquiry through follow-up.',
    outcomes: ['Attract better-fit prospects', 'Improve lead qualification', 'Reduce gaps in follow-up', 'Connect marketing activity to pipeline']
  },
  {
    slug: 'branding', title: 'Branding', h1: 'Branding Agency Miami', processHeading: 'A brand strategy process built around your identity.',
    short: 'Clarify what your business stands for and express it through a brand people can recognize and trust.', icon: Palette, category: 'Brand Strategy',
    deliverables: ['Positioning and core messaging', 'Visual identity system', 'Practical brand guidelines', 'Digital rollout direction'],
    marketLens: 'Miami brands speak to local communities, international visitors and customers across the U.S. A useful identity needs to feel distinctive while staying clear across cultures, channels and formats.',
    seoContent: { eyebrow: 'Miami brand development', heading: 'A brand system your team can use every day.', paragraphs: ['We start with the business, audience and competitive context before discussing colors or logos. Positioning and messaging give the visual identity a reason to exist and help customers understand why the brand matters.', 'The result is a practical system for websites, sales materials, campaigns and customer touchpoints. Guidelines make it easier for internal teams and partners to present the brand consistently.'] },
    engagementIntro: 'We uncover the strongest truthful idea at the center of the business. That idea guides the message, voice and visual choices that follow.',
    howWeWork: 'Strategy and identity develop through focused working sessions, clear creative directions and practical testing across real applications. Final guidance is built for daily use.',
    outcomes: ['Clarify your market position', 'Create a recognizable identity', 'Make messaging easier to use', 'Present one consistent brand across channels']
  },
  {
    slug: 'technical-seo', title: 'Technical SEO', processHeading: 'A technical SEO process built for measurable growth.',
    short: 'Remove crawl, indexing, performance and structured-data problems that limit organic visibility.', icon: Wrench, category: 'Organic Growth',
    deliverables: ['Technical SEO audit', 'Prioritized remediation plan', 'Schema and indexation guidance', 'Core Web Vitals plan'],
    marketLens: 'Local visibility still depends on a site search engines can crawl, understand and trust. A sound technical foundation supports Miami landing pages and wider U.S. search growth without creating duplicate location content.',
    seoContent: { eyebrow: 'Technical search foundations', heading: 'Fix the barriers between your content and search results.', paragraphs: ['Technical SEO reveals where crawling, rendering, indexation, duplication or performance issues prevent useful pages from competing. We separate critical problems from low-value warnings so the team knows what to fix first.', 'Recommendations account for the platform, development resources and business risk. Validation after implementation confirms whether the change worked and identifies the next priority.'] },
    engagementIntro: 'We examine how search engines discover, render and index the site before prioritizing issues by impact and effort. The output is a plan developers and marketers can use together.',
    howWeWork: 'Findings include evidence, affected URLs and a clear recommendation. We support implementation, validate releases and monitor the search signals that should change.',
    outcomes: ['Improve crawl and indexation quality', 'Reduce duplicate or conflicting URLs', 'Strengthen page speed and usability', 'Give developers actionable priorities']
  },
  {
    slug: 'social-media-management', title: 'Social Media Management', processHeading: 'A consistent social media management process.',
    short: 'Plan, publish and review social content consistently without losing the voice of your brand.', icon: CalendarHeart, category: 'Social',
    deliverables: ['Editorial calendar', 'Content production workflow', 'Publishing and community guidance', 'Monthly performance insights'],
    marketLens: 'Miami audiences move quickly across platforms and communities. Consistent management keeps the brand responsive and recognizable while allowing national campaigns to stay coordinated.',
    seoContent: { eyebrow: 'Consistent social execution', heading: 'A sustainable publishing rhythm for your brand.', paragraphs: ['Social media becomes difficult when every post starts from a blank page. We create clear themes, approval steps and production routines so the team can publish useful content consistently.', 'Community guidance helps the brand respond in a human and timely way. Monthly reviews identify what audiences value and where the calendar should adapt.'] },
    engagementIntro: 'We establish channel priorities, content responsibilities and a realistic publishing cadence. The system is designed around the resources the business actually has.',
    howWeWork: 'Ideas move through planning, production, approval and publishing with clear owners. Performance reviews turn audience response into better future content.',
    outcomes: ['Publish with greater consistency', 'Protect a recognizable brand voice', 'Reduce last-minute content pressure', 'Use audience response to improve planning']
  },
  {
    slug: 'facebook-instagram-advertising', title: 'Facebook & Instagram Ads', processHeading: 'A Meta advertising strategy built to generate demand.',
    short: 'Use audience insight, strong creative and reliable tracking to make Meta advertising more accountable.', icon: Instagram, category: 'Paid Growth',
    deliverables: ['Audience and funnel strategy', 'Creative testing plan', 'Campaign management', 'Conversion and funnel reporting'],
    marketLens: 'Meta campaigns can reach Miami communities and national audiences with precision, but success depends on relevant creative and a credible next step after the click.',
    seoContent: { eyebrow: 'Paid social advertising', heading: 'Meta campaigns built to learn and improve.', paragraphs: ['We shape campaigns around the customer problem, buying stage and action that matters. Audience strategy and creative concepts are developed together so the message feels relevant when it appears in the feed.', 'Testing compares meaningful differences in message, format and offer. Conversion tracking and landing-page data show whether attention becomes a useful business result.'] },
    engagementIntro: 'We define the audience, offer and conversion path before building campaigns. This keeps creative production focused and gives every test a clear question.',
    howWeWork: 'Campaigns are monitored for delivery, creative fatigue, conversion quality and cost. New learning informs the next creative round instead of producing endless minor variations.',
    outcomes: ['Reach relevant local or national audiences', 'Build a repeatable creative testing process', 'Improve the path from ad to action', 'Measure results beyond platform clicks']
  },
  {
    slug: 'content-marketing', title: 'Content Marketing', processHeading: 'A content strategy designed to build trust and visibility.',
    short: 'Turn business expertise into useful content that answers real questions and supports buying decisions.', icon: FileText, category: 'Content',
    deliverables: ['Audience and topic strategy', 'Editorial roadmap', 'Content briefs and production', 'Distribution and performance plan'],
    marketLens: 'Useful content can build trust with a customer in Miami or anywhere in the U.S. The strongest topics come from real customer questions, local experience and the expertise inside the business.',
    seoContent: { eyebrow: 'Useful content systems', heading: 'Content created to help people make a decision.', paragraphs: ['We identify the questions customers ask before they choose, buy or contact a business. Those questions become a focused editorial plan across search, email, social media and sales support.', 'Every piece needs a clear audience and purpose. Original experience, practical detail and thoughtful distribution matter more than publishing volume.'] },
    engagementIntro: 'We gather customer questions, business expertise and search demand into one topic strategy. Priorities reflect what the audience needs and what the team can support with real knowledge.',
    howWeWork: 'Briefs define the reader, question, evidence and next step. Content is reviewed for clarity, accuracy and usefulness before distribution and performance analysis.',
    outcomes: ['Answer valuable customer questions', 'Support organic search visibility', 'Give sales teams useful resources', 'Build trust through original expertise']
  }
];

export const legacyServicePages = {
  'google-ads-ppc': {
    slug: 'google-ads-ppc', title: 'Google Ads & PPC', processHeading: 'A practical system, not a disconnected set of tasks.',
    short: 'Capture active demand with disciplined targeting, creative testing and clear attribution.', icon: MousePointerClick, category: 'Paid Growth',
    deliverables: ['Account architecture', 'Keyword strategy', 'Ad creative', 'Conversion reporting'],
    image: '/images/brand-studio.webp', seoImage: '/images/miami-hero.webp'
  }
};

export function getServiceContent(slug) {
  return services.find((service) => service.slug === slug) || legacyServicePages[slug] || null;
}

export const industries = ['Hospitality & Tourism', 'Real Estate', 'Professional Services', 'Health & Wellness', 'Home Services', 'Retail & E-commerce'];

export const process = [
  ['Discover', 'We learn how the business earns revenue, what customers value and where momentum slows.'],
  ['Focus', 'We choose the opportunities most likely to create a meaningful business result.'],
  ['Build', 'Strategy, creative, media and technology move through one accountable workflow.'],
  ['Learn', 'Clear measurement turns each launch into a better next decision.']
];
