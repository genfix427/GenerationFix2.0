import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, LineChart, Sparkles, Target, Users } from 'lucide-react';
import Seo from '../components/Seo'; import Reveal from '../components/Reveal'; import Newsletter from '../components/Newsletter';
import { industries, process, services } from '../data/content';

const principles = [
  { icon: Target, title: 'Commercial clarity', text: 'Every recommendation connects to a customer decision and a business outcome.' },
  { icon: Sparkles, title: 'Creative that earns attention', text: 'Distinctive ideas, shaped for the channel and faithful to your brand.' },
  { icon: LineChart, title: 'Measurement that guides', text: 'A practical view of performance, without vanity metrics or black-box reporting.' },
  { icon: Users, title: 'Senior partnership', text: 'Direct, collaborative thinking from discovery through optimization.' }
];

export default function Home() {
  return <>
    <Seo description="GenerationsFix is a Miami digital growth agency uniting strategy, creative, media, and technology." />
    <section className="hero">
      <div className="hero-image" /><div className="hero-overlay" /><div className="hero-grid" />
      <div className="container hero-content"><motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
        <span className="hero-kicker"><i /> Miami-born. Growth-minded.</span>
        <h1>Build the brand.<br />Create the <em>momentum.</em></h1>
        <p>GenerationsFix brings strategy, creative, media, and technology into one focused growth partner for ambitious businesses.</p>
        <div className="hero-actions"><Link className="button button-coral" to="/consultation">Get a free consultation</Link><Link className="button button-ghost" to="/services">Explore our services</Link></div>
        <div className="hero-proof"><span><Check /> Strategy built around your business</span><span><Check /> Clear, accountable execution</span></div>
      </motion.div></div>
      <a className="scroll-cue" href="#intro" aria-label="Scroll to introduction"><ChevronDown /></a>
    </section>

    <section id="intro" className="section intro"><div className="container intro-grid"><Reveal><span className="eyebrow">One connected growth team</span><h2>Less noise.<br /><span>More forward motion.</span></h2></Reveal><Reveal delay={.1}><p className="lead">Digital marketing works better when the parts work together. We unite the customer insight, creative thinking, channel expertise, and technical execution needed to move from scattered activity to a coherent growth system.</p><Link className="inline-link" to="/about">How we work <ArrowRight /></Link></Reveal></div></section>

    <section className="section services-preview"><div className="container"><div className="section-heading"><div><span className="eyebrow">Capabilities</span><h2>The right expertise, connected.</h2></div><Link className="inline-link" to="/services">View all services <ArrowRight /></Link></div><div className="service-grid">{services.slice(0, 6).map((service, i) => { const Icon = service.icon; return <Reveal key={service.slug} delay={(i % 3) * .06}><Link className="service-card" to={`/services/${service.slug}`}><span className="service-icon"><Icon /></span><small>{service.category}</small><h3>{service.title}</h3><p>{service.short}</p><span className="card-link">Explore service <ArrowRight /></span></Link></Reveal>; })}</div></div></section>

    <section className="dark-section section"><div className="container"><div className="section-heading light"><div><span className="eyebrow light">Why GenerationsFix</span><h2>Built for meaningful growth.</h2></div><p>Not more marketing activity. Better decisions, stronger execution, and a system your team can understand.</p></div><div className="principle-grid">{principles.map(({ icon: Icon, title, text }) => <Reveal key={title}><article><Icon /><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="section process"><div className="container"><div className="process-grid"><Reveal><span className="eyebrow">Our process</span><h2>Progress without the mystery.</h2><p className="lead">A focused rhythm that keeps strategy close to execution and learning close to every decision.</p><Link className="button button-outline" to="/consultation">Start a conversation</Link></Reveal><div className="process-list">{process.map(([title, text], i) => <Reveal key={title} delay={i * .05}><article><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article></Reveal>)}</div></div></div></section>

    <section className="section industries"><div className="container"><div className="section-heading"><div><span className="eyebrow">Industry context matters</span><h2>Strategy shaped around how your market moves.</h2></div></div><div className="industry-list">{industries.map((x, i) => <Link key={x} to="/industries"><span>{String(i + 1).padStart(2, '0')}</span>{x}<ArrowRight /></Link>)}</div></div></section>

    <section className="cta-band"><div className="container"><span className="eyebrow light">Your next growth chapter</span><h2>Ready to turn ambition into a clearer plan?</h2><p>Bring us the opportunity, the challenge, or even the messy middle. We’ll help define the smartest next move.</p><Link className="button button-coral" to="/consultation">Book a free consultation</Link></div></section>
    <Newsletter />
  </>;
}
