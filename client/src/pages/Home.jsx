import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, CalendarCheck, Check, ChevronDown, Layers3, MapPin, Plus, Route, SearchCheck, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import Newsletter from '../components/Newsletter';
import SiteImage from '../components/SiteImage';
import { industries, process, services } from '../data/content';

const serviceImages = [
  '/images/performance-marketing.webp', '/images/miami-hospitality.webp', '/images/growth-system.webp',
  '/images/brand-studio.webp', '/images/agency-team.webp', '/images/miami-hero.webp'
];

const disciplines = [
  ['01', 'Strategy', 'Choose the right business problem and give every channel one clear direction.'],
  ['02', 'Creative', 'Express the strategy in a way people can notice, understand and remember.'],
  ['03', 'Performance', 'Meet active demand and create a clear path from attention to action.'],
  ['04', 'Technology', 'Connect the customer experience, data and measurement behind steady growth.']
];

const miamiAreas = ['Brickell', 'Downtown Miami', 'Coral Gables', 'Doral', 'Wynwood', 'Miami Beach', 'Kendall', 'Aventura'];

const nextSteps = [
  { icon: CalendarCheck, title: 'Share the business context', text: 'Tell us what needs to change, where progress has slowed and what a useful result would look like.' },
  { icon: SearchCheck, title: 'Get a focused point of view', text: 'We review the opportunity, ask direct questions and identify the most useful place to begin.' },
  { icon: Route, title: 'Leave with a clear next move', text: 'If there is a strong fit, we recommend a practical scope, working rhythm and measurement plan.' }
];

export default function Home() {
  return <>
    <Seo path="/" />
    <section className="hero hero-v2">
      <SiteImage className="hero-image" src="/images/miami-hero.webp" loading="eager" fetchPriority="high" /><div className="hero-overlay" /><div className="hero-grid" />
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="container hero-content">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <span className="hero-kicker"><i /> Miami digital marketing agency</span>
          <h1>Miami Digital<br />Marketing <em>Agency</em></h1>
          <p>GenerationsFix is a full-service digital marketing agency in Miami. We help local and U.S. businesses connect SEO, websites, paid media, social media, email and branding around clear growth goals.</p>
          <div className="hero-actions"><Link className="button button-coral" to="/consultation/">Request a free strategy call</Link><Link className="button button-ghost" to="/services/">Explore Miami growth services</Link></div>
          <div className="hero-proof"><span><Check /> Miami-based partnership</span><span><Check /> Senior-led, connected execution</span></div>
        </motion.div>
      </div>
      <motion.aside className="hero-insight-card" initial={false} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35, duration: .8 }}>
        <span className="insight-label"><Sparkles /> The GenerationsFix approach</span><strong>Clarity before channels.</strong><p>We define the business problem first. Then we choose the marketing work that can solve it.</p><div className="insight-meter"><i /><i /><i /><i /></div>
      </motion.aside>
      <a className="scroll-cue" href="#story" aria-label="Scroll to introduction"><ChevronDown /></a>
    </section>

    <div className="expertise-ribbon" aria-label="Our expertise"><div><span>Brand strategy</span><i /><span>Digital experiences</span><i /><span>Demand generation</span><i /><span>Content systems</span><i /><span>Marketing technology</span><i /><span>Miami insight</span><i /></div></div>

    <section id="story" className="section story-section"><div className="container story-grid">
      <Reveal className="story-copy"><span className="eyebrow">A focused agency partner</span><h2>Senior thinking.<br /><em>Practical execution.</em></h2><p className="lead">Growth rarely comes from adding more disconnected activity. It comes from understanding the customer journey and making the right improvements work together.</p><Link className="editorial-link" to="/about/">Meet GenerationsFix <Plus /></Link></Reveal>
      <Reveal className="story-visual" delay={.1}><SiteImage src="/images/agency-team.webp" loading="lazy" /><div className="story-caption"><small>One integrated team</small><strong>Strategy · Creative · Media · Technology</strong></div><div className="story-stamp"><Layers3 /><span>Built<br />together</span></div></Reveal>
    </div></section>

    <section className="section miami-market-section"><div className="container miami-market-grid">
      <Reveal className="miami-market-image"><SiteImage src="/images/miami-hospitality.webp" loading="lazy" /><span><MapPin /> Miami, Florida</span></Reveal>
      <Reveal className="miami-market-copy" delay={.08}><span className="eyebrow">Built for the Miami market</span><h2>Local insight with the reach to support U.S. growth.</h2><p className="lead">Miami is a mobile-first and relationship-driven market where visibility, reputation and responsiveness influence who earns the call.</p><p>We help businesses compete locally without limiting the strategy to one city. The same foundation can support expansion across Florida or into wider U.S. markets as customer demand grows.</p><p className="contextual-links">Strengthen discovery with our <Link to="/services/seo/">SEO services in Miami</Link>, improve the customer journey through <Link to="/services/website-development/">website development services</Link>, capture demand with <Link to="/services/ppc/">Google Ads management</Link> and build relevance through <Link to="/services/social-media-marketing/">social media marketing</Link>.</p><div className="miami-market-points"><span><SearchCheck /> Reach customers with active intent</span><span><Building2 /> Build trust before the first conversation</span><span><Route /> Connect attention to accountable follow-up</span></div><div className="miami-area-list" aria-label="Miami service areas">{miamiAreas.map((area) => <span key={area}>{area}</span>)}</div><Link className="button button-outline" to="/contact/">Talk with our Miami team</Link></Reveal>
    </div></section>

    <section className="section capability-showcase"><div className="container">
      <div className="section-heading editorial-heading"><div><span className="eyebrow">Capabilities</span><h2>Choose the expertise<br />your next goal requires.</h2></div><p>Start with one clear need or connect several services around the same customer journey.</p></div>
      <div className="visual-service-grid">{services.slice(0, 6).map((service, i) => { const Icon = service.icon; return <Reveal key={service.slug} className={`visual-service-item item-${i + 1}`} delay={(i % 3) * .06}><Link to={`/services/${service.slug}/`}><SiteImage src={serviceImages[i]} loading="lazy" /><div className="visual-service-shade" /><div className="visual-service-top"><span>{String(i + 1).padStart(2, '0')}</span><Icon /></div><div className="visual-service-copy"><small>{service.category}</small><h3>{service.title}</h3><p>{service.short}</p><span className="open-service"><Plus /> Explore</span></div></Link></Reveal>; })}</div>
      <div className="center-action"><Link className="button button-outline" to="/services/">View all services</Link></div>
    </div></section>

    <section className="system-feature"><SiteImage src="/images/growth-system.webp" loading="lazy" /><div className="system-shade" /><div className="container system-content"><Reveal><span className="eyebrow light">One connected growth system</span><h2>Four disciplines.<br />One direction.</h2><p>Brand, demand, digital experience and technology should support the same customer decision. We connect the work so each improvement strengthens the next.</p></Reveal><div className="discipline-grid">{disciplines.map(([number, title, text]) => <Reveal key={title}><article><span>{number}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section work-story"><div className="container work-story-grid">
      <Reveal className="work-story-image"><SiteImage src="/images/brand-studio.webp" loading="lazy" /><span className="image-index">Creative systems</span></Reveal>
      <Reveal className="work-story-copy" delay={.08}><span className="eyebrow">Creative with a clear job</span><h2>Earn attention. Make the next step easy.</h2><p>Distinctive design matters when it helps people understand, trust and choose the business. We connect the brand idea with the landing page, campaign and customer action.</p><div className="mini-principles"><span>Recognizable brand language</span><span>Conversion-aware experience</span><span>Channel-ready creative</span></div><Link className="editorial-link" to="/work/">See how we work <Plus /></Link></Reveal>
    </div></section>

    <section className="dark-section section principles-v2"><div className="container"><div className="section-heading light editorial-heading"><div><span className="eyebrow light">How we create momentum</span><h2>A clear path<br />from question to action.</h2></div><p>Strategy stays close to execution. Evidence informs each next decision.</p></div><div className="process-gallery">{process.map(([title, text], i) => <Reveal key={title} delay={i * .05}><article><div className="process-photo"><SiteImage src={[serviceImages[4], serviceImages[2], serviceImages[0], serviceImages[1]][i]} loading="lazy" /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section industry-editorial"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">Markets we understand</span><h2>Local context.<br />Industry-specific choices.</h2></div><p>Customers compare a hotel differently from a law firm or home service. The strategy should reflect that difference.</p></div><div className="industry-visual-grid"><Link className="industry-hero-card" to="/industries/"><SiteImage src="/images/miami-hospitality.webp" loading="lazy" /><div><small>Featured perspective</small><h3>{industries[0]}</h3><p>Build preference before the booking and a relationship after the visit.</p></div></Link><div className="industry-compact-list">{industries.slice(1).map((industry, i) => <Link key={industry} to="/industries/"><span>0{i + 2}</span><strong>{industry}</strong><Plus /></Link>)}</div></div></div></section>

    <section className="section next-step-section"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">A useful first conversation</span><h2>Know what happens next.</h2></div><p>Bring the business question. We’ll listen, assess the fit and recommend a practical next step without a generic pitch deck.</p></div><div className="next-step-grid">{nextSteps.map(({ icon: Icon, title, text }) => <Reveal key={title}><article><span><Icon /></span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div><div className="center-action"><Link className="button button-coral" to="/consultation/">Request your free consultation</Link></div></div></section>

    <section className="cinematic-cta"><SiteImage src="/images/miami-hero.webp" loading="lazy" /><div className="cinematic-cta-shade" /><div className="container"><span className="eyebrow light">A clearer next move</span><h2>Bring us the goal.<br />We’ll help define the path.</h2><p>Start with the opportunity, the obstacle or the decision you need to make.</p><Link className="button button-coral" to="/consultation/">Book a free consultation</Link></div></section>
    <Newsletter />
  </>;
}
