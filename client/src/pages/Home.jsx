import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Layers3, Plus, Sparkles } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import Newsletter from '../components/Newsletter';
import { industries, process, services } from '../data/content';

const serviceImages = [
  '/images/performance-marketing.png', '/images/miami-hospitality.png', '/images/growth-system.png',
  '/images/brand-studio.png', '/images/agency-team.png', '/images/miami-hero.png'
];

const disciplines = [
  ['01', 'Strategy', 'Find the sharpest opportunity and give every channel a shared direction.'],
  ['02', 'Creative', 'Turn the strategy into a brand people notice, remember, and choose.'],
  ['03', 'Performance', 'Meet active demand and build intelligent paths to conversion.'],
  ['04', 'Technology', 'Connect the experience, data, and automation behind sustainable growth.']
];

export default function Home() {
  return <>
    <Seo description="GenerationsFix is a Miami digital growth agency uniting strategy, creative, media, and technology." />
    <section className="hero hero-v2">
      <div className="hero-image" /><div className="hero-overlay" /><div className="hero-grid" />
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="container hero-content">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
          <span className="hero-kicker"><i /> Independent digital growth studio · Miami</span>
          <h1>Make your brand<br />impossible to <em>ignore.</em></h1>
          <p>Strategy, creative, media, and technology—connected into one decisive growth system for businesses ready to move.</p>
          <div className="hero-actions"><Link className="button button-coral" to="/consultation">Plan your next move</Link><Link className="button button-ghost" to="/services">Explore our expertise</Link></div>
          <div className="hero-proof"><span><Check /> Senior strategic partnership</span><span><Check /> One connected team</span></div>
        </motion.div>
      </div>
      <motion.aside className="hero-insight-card" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35, duration: .8 }}>
        <span className="insight-label"><Sparkles /> The GenerationsFix difference</span><strong>Clarity before channels.</strong><p>We solve the business question first—then build the right marketing system around it.</p><div className="insight-meter"><i /><i /><i /><i /></div>
      </motion.aside>
      <a className="scroll-cue" href="#story" aria-label="Scroll to introduction"><ChevronDown /></a>
    </section>

    <div className="expertise-ribbon" aria-label="Our expertise"><div><span>Brand strategy</span><i /><span>Digital experiences</span><i /><span>Demand generation</span><i /><span>Content systems</span><i /><span>Marketing technology</span><i /><span>Miami insight</span><i /></div></div>

    <section id="story" className="section story-section"><div className="container story-grid">
      <Reveal className="story-copy"><span className="eyebrow">A different kind of agency partner</span><h2>Big-agency thinking.<br /><em>Built to move faster.</em></h2><p className="lead">The strongest growth does not come from doing more. It comes from seeing the whole system clearly—and making a few smart moves work together.</p><Link className="editorial-link" to="/about">Meet GenerationsFix <Plus /></Link></Reveal>
      <Reveal className="story-visual" delay={.1}><img src="/images/agency-team.png" alt="Creative and strategy team collaborating in a Miami studio" loading="lazy" /><div className="story-caption"><small>One integrated team</small><strong>Strategy · Creative · Media · Technology</strong></div><div className="story-stamp"><Layers3 /><span>Built<br />together</span></div></Reveal>
    </div></section>

    <section className="section capability-showcase"><div className="container">
      <div className="section-heading editorial-heading"><div><span className="eyebrow">Capabilities</span><h2>Specialists in the moments<br />that move a business.</h2></div><p>Focused expertise, assembled around the opportunity—not a predetermined menu of tactics.</p></div>
      <div className="visual-service-grid">{services.slice(0, 6).map((service, i) => { const Icon = service.icon; return <Reveal key={service.slug} className={`visual-service-item item-${i + 1}`} delay={(i % 3) * .06}><Link to={`/services/${service.slug}`}><img src={serviceImages[i]} alt="" loading="lazy" /><div className="visual-service-shade" /><div className="visual-service-top"><span>{String(i + 1).padStart(2, '0')}</span><Icon /></div><div className="visual-service-copy"><small>{service.category}</small><h3>{service.title}</h3><p>{service.short}</p><span className="open-service"><Plus /> Explore</span></div></Link></Reveal>; })}</div>
      <div className="center-action"><Link className="button button-outline" to="/services">View all sixteen services</Link></div>
    </div></section>

    <section className="system-feature"><img src="/images/growth-system.png" alt="Abstract connected growth system in glass and turquoise light" loading="lazy" /><div className="system-shade" /><div className="container system-content"><Reveal><span className="eyebrow light">The connected growth system</span><h2>Four disciplines.<br />One direction.</h2><p>Every part of the customer experience should reinforce the next. We connect brand, demand, experience, and infrastructure so momentum compounds.</p></Reveal><div className="discipline-grid">{disciplines.map(([number, title, text]) => <Reveal key={title}><article><span>{number}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section work-story"><div className="container work-story-grid">
      <Reveal className="work-story-image"><img src="/images/brand-studio.png" alt="Premium Miami-inspired brand and digital design system" loading="lazy" /><span className="image-index">Creative systems</span></Reveal>
      <Reveal className="work-story-copy" delay={.08}><span className="eyebrow">Where ideas become useful</span><h2>Beautiful enough to earn attention. Smart enough to earn action.</h2><p>We bring the brand expression and the performance logic into the same room. That means every landing page, campaign, and customer touchpoint can look distinctive while doing a clear commercial job.</p><div className="mini-principles"><span>Distinctive brand language</span><span>Conversion-aware experience</span><span>Channel-ready creative</span></div><Link className="editorial-link" to="/work">See how we think <Plus /></Link></Reveal>
    </div></section>

    <section className="dark-section section principles-v2"><div className="container"><div className="section-heading light editorial-heading"><div><span className="eyebrow light">How we create momentum</span><h2>A clear operating rhythm,<br />from question to growth.</h2></div><p>Strategy stays close to the work. Learning stays close to every decision.</p></div><div className="process-gallery">{process.map(([title, text], i) => <Reveal key={title} delay={i * .05}><article><div className="process-photo"><img src={[serviceImages[4], serviceImages[2], serviceImages[0], serviceImages[1]][i]} alt="" loading="lazy" /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section industry-editorial"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">Markets we understand</span><h2>Local context.<br />Category intelligence.</h2></div><p>The customer journey changes by industry. The quality of the strategy should change with it.</p></div><div className="industry-visual-grid"><Link className="industry-hero-card" to="/industries"><img src="/images/miami-hospitality.png" alt="Independent Miami hospitality business welcoming guests" loading="lazy" /><div><small>Featured perspective</small><h3>{industries[0]}</h3><p>Build preference before the booking—and a relationship after the visit.</p></div></Link><div className="industry-compact-list">{industries.slice(1).map((industry, i) => <Link key={industry} to="/industries"><span>0{i + 2}</span><strong>{industry}</strong><Plus /></Link>)}</div></div></div></section>

    <section className="cinematic-cta"><img src="/images/miami-hero.png" alt="Miami skyline across Biscayne Bay at blue hour" loading="lazy" /><div className="cinematic-cta-shade" /><div className="container"><span className="eyebrow light">Your next growth chapter</span><h2>Bring us the ambition.<br />We’ll help build the momentum.</h2><p>Start with the opportunity, the challenge, or the messy middle.</p><Link className="button button-coral" to="/consultation">Book a free consultation</Link></div></section>
    <Newsletter />
  </>;
}
