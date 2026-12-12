import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, CalendarCheck, Check, ChevronDown, Layers3, MapPin, Plus, Route, SearchCheck, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import Newsletter from '../components/Newsletter';
import { industries, process, services } from '../data/content';

const serviceImages = [
  '/images/performance-marketing.webp', '/images/miami-hospitality.webp', '/images/growth-system.webp',
  '/images/brand-studio.webp', '/images/agency-team.webp', '/images/miami-hero.webp'
];

const disciplines = [
  ['01', 'Strategy', 'Find the sharpest opportunity and give every channel a shared direction.'],
  ['02', 'Creative', 'Turn the strategy into a brand people notice, remember, and choose.'],
  ['03', 'Performance', 'Meet active demand and build intelligent paths to conversion.'],
  ['04', 'Technology', 'Connect the experience, data, and measurement behind sustainable growth.']
];

const miamiAreas = ['Brickell', 'Downtown Miami', 'Coral Gables', 'Doral', 'Wynwood', 'Miami Beach', 'Kendall', 'Aventura'];

const nextSteps = [
  { icon: CalendarCheck, title: 'Share the business context', text: 'Tell us what you are trying to change, where growth is stalling, and what a useful outcome would look like.' },
  { icon: SearchCheck, title: 'Get a focused point of view', text: 'We review the opportunity, ask the right questions, and identify the highest-leverage place to begin.' },
  { icon: Route, title: 'Leave with a clear next move', text: 'If there is a strong fit, we recommend a practical scope, operating rhythm, and measurement plan.' }
];

export default function Home() {
  return <>
    <Seo path="/" />
    <section className="hero hero-v2">
      <div className="hero-image" /><div className="hero-overlay" /><div className="hero-grid" />
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="container hero-content">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <span className="hero-kicker"><i /> Miami digital marketing agency</span>
          <h1>Miami Digital<br />Marketing <em>Agency</em></h1>
          <p>GenerationsFix is a full service digital marketing agency in Miami, providing connected digital marketing services across SEO, websites, paid media, social, email, branding, and lead generation.</p>
          <div className="hero-actions"><Link className="button button-coral" to="/consultation/">Request a free strategy call</Link><Link className="button button-ghost" to="/services/">Explore Miami growth services</Link></div>
          <div className="hero-proof"><span><Check /> Miami-based partnership</span><span><Check /> Senior-led, connected execution</span></div>
        </motion.div>
      </div>
      <motion.aside className="hero-insight-card" initial={false} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35, duration: .8 }}>
        <span className="insight-label"><Sparkles /> The GenerationsFix difference</span><strong>Clarity before channels.</strong><p>We solve the business question first—then build the right marketing system around it.</p><div className="insight-meter"><i /><i /><i /><i /></div>
      </motion.aside>
      <a className="scroll-cue" href="#story" aria-label="Scroll to introduction"><ChevronDown /></a>
    </section>

    <div className="expertise-ribbon" aria-label="Our expertise"><div><span>Brand strategy</span><i /><span>Digital experiences</span><i /><span>Demand generation</span><i /><span>Content systems</span><i /><span>Marketing technology</span><i /><span>Miami insight</span><i /></div></div>

    <section id="story" className="section story-section"><div className="container story-grid">
      <Reveal className="story-copy"><span className="eyebrow">A different kind of agency partner</span><h2>Big-agency thinking.<br /><em>Built to move faster.</em></h2><p className="lead">The strongest growth does not come from doing more. It comes from seeing the whole system clearly—and making a few smart moves work together.</p><Link className="editorial-link" to="/about/">Meet GenerationsFix <Plus /></Link></Reveal>
      <Reveal className="story-visual" delay={.1}><img src="/images/agency-team.webp" alt="Creative and strategy team collaborating in a Miami studio" loading="lazy" /><div className="story-caption"><small>One integrated team</small><strong>Strategy · Creative · Media · Technology</strong></div><div className="story-stamp"><Layers3 /><span>Built<br />together</span></div></Reveal>
    </div></section>

    <section className="section miami-market-section"><div className="container miami-market-grid">
      <Reveal className="miami-market-image"><img src="/images/miami-hospitality.webp" alt="Miami business district and hospitality market" loading="lazy" /><span><MapPin /> Miami, Florida</span></Reveal>
      <Reveal className="miami-market-copy" delay={.08}><span className="eyebrow">Built for the Miami market</span><h2>Digital marketing agency services shaped by local context.</h2><p className="lead">Miami is a relationship-driven, mobile-first market where local visibility and brand trust often determine who gets the call.</p><p>Businesses comparing digital marketing agency services need more than disconnected tactics. Choosing the best digital marketing agency in Miami starts with finding a partner that connects organic search, paid demand, content, social media, web experience, and accountable follow-up.</p><p className="contextual-links">Build a connected growth plan with our <Link to="/services/seo/">SEO services in Miami</Link>, conversion-focused <Link to="/services/website-development/">Website development services</Link>, accountable <Link to="/services/ppc/">Google Ads management</Link>, and locally relevant <Link to="/services/social-media-marketing/">Social media marketing</Link>.</p><div className="miami-market-points"><span><SearchCheck /> Win high-intent search discovery</span><span><Building2 /> Build credibility before the first conversation</span><span><Route /> Connect the click to accountable follow-up</span></div><div className="miami-area-list" aria-label="Miami service areas">{miamiAreas.map((area) => <span key={area}>{area}</span>)}</div><Link className="button button-outline" to="/contact/">Talk with our Miami team</Link></Reveal>
    </div></section>

    <section className="section capability-showcase"><div className="container">
      <div className="section-heading editorial-heading"><div><span className="eyebrow">Capabilities</span><h2>Specialists in the moments<br />that move a business.</h2></div><p>Focused expertise, assembled around the opportunity—not a predetermined menu of tactics.</p></div>
      <div className="visual-service-grid">{services.slice(0, 6).map((service, i) => { const Icon = service.icon; return <Reveal key={service.slug} className={`visual-service-item item-${i + 1}`} delay={(i % 3) * .06}><Link to={`/services/${service.slug}/`}><img src={serviceImages[i]} alt="" loading="lazy" /><div className="visual-service-shade" /><div className="visual-service-top"><span>{String(i + 1).padStart(2, '0')}</span><Icon /></div><div className="visual-service-copy"><small>{service.category}</small><h3>{service.title}</h3><p>{service.short}</p><span className="open-service"><Plus /> Explore</span></div></Link></Reveal>; })}</div>
      <div className="center-action"><Link className="button button-outline" to="/services/">View all services</Link></div>
    </div></section>

    <section className="system-feature"><img src="/images/growth-system.webp" alt="Abstract connected growth system in glass and turquoise light" loading="lazy" /><div className="system-shade" /><div className="container system-content"><Reveal><span className="eyebrow light">The connected growth system</span><h2>Four disciplines.<br />One direction.</h2><p>Every part of the customer experience should reinforce the next. We connect brand, demand, experience, and infrastructure so momentum compounds.</p></Reveal><div className="discipline-grid">{disciplines.map(([number, title, text]) => <Reveal key={title}><article><span>{number}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section work-story"><div className="container work-story-grid">
      <Reveal className="work-story-image"><img src="/images/brand-studio.webp" alt="Premium Miami-inspired brand and digital design system" loading="lazy" /><span className="image-index">Creative systems</span></Reveal>
      <Reveal className="work-story-copy" delay={.08}><span className="eyebrow">Where ideas become useful</span><h2>Beautiful enough to earn attention. Smart enough to earn action.</h2><p>We bring the brand expression and the performance logic into the same room. That means every landing page, campaign, and customer touchpoint can look distinctive while doing a clear commercial job.</p><div className="mini-principles"><span>Distinctive brand language</span><span>Conversion-aware experience</span><span>Channel-ready creative</span></div><Link className="editorial-link" to="/work/">See how we think <Plus /></Link></Reveal>
    </div></section>

    <section className="dark-section section principles-v2"><div className="container"><div className="section-heading light editorial-heading"><div><span className="eyebrow light">How we create momentum</span><h2>A clear operating rhythm,<br />from question to growth.</h2></div><p>Strategy stays close to the work. Learning stays close to every decision.</p></div><div className="process-gallery">{process.map(([title, text], i) => <Reveal key={title} delay={i * .05}><article><div className="process-photo"><img src={[serviceImages[4], serviceImages[2], serviceImages[0], serviceImages[1]][i]} alt="" loading="lazy" /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section industry-editorial"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">Markets we understand</span><h2>Local context.<br />Category intelligence.</h2></div><p>The customer journey changes by industry. The quality of the strategy should change with it.</p></div><div className="industry-visual-grid"><Link className="industry-hero-card" to="/industries/"><img src="/images/miami-hospitality.webp" alt="Independent Miami hospitality business welcoming guests" loading="lazy" /><div><small>Featured perspective</small><h3>{industries[0]}</h3><p>Build preference before the booking—and a relationship after the visit.</p></div></Link><div className="industry-compact-list">{industries.slice(1).map((industry, i) => <Link key={industry} to="/industries/"><span>0{i + 2}</span><strong>{industry}</strong><Plus /></Link>)}</div></div></div></section>

    <section className="section next-step-section"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">A useful first conversation</span><h2>Know exactly what happens next.</h2></div><p>No generic pitch deck and no pressure. Start with the business question and receive a direct recommendation.</p></div><div className="next-step-grid">{nextSteps.map(({ icon: Icon, title, text }) => <Reveal key={title}><article><span><Icon /></span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div><div className="center-action"><Link className="button button-coral" to="/consultation/">Request your free consultation</Link></div></div></section>

    <section className="cinematic-cta"><img src="/images/miami-hero.webp" alt="Miami skyline across Biscayne Bay at blue hour" loading="lazy" /><div className="cinematic-cta-shade" /><div className="container"><span className="eyebrow light">Your next growth chapter</span><h2>Bring us the ambition.<br />We’ll help build the momentum.</h2><p>Start with the opportunity, the challenge, or the messy middle.</p><Link className="button button-coral" to="/consultation/">Book a free consultation</Link></div></section>
    <Newsletter />
  </>;
}
