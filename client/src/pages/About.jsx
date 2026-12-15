import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SiteImage from '../components/SiteImage';

export default function About() {
  return <>
    <PageHero eyebrow="About GenerationsFix" title="A Miami agency built around clear business decisions." description="We bring strategy, creative, media and technology together so each part of marketing supports the same customer journey." path="/about" />
    <section className="about-image-lead"><SiteImage src="/images/agency-team.webp" /><div className="container"><span><MapPin /> Miami, Florida</span><strong>One team. One direction. Work with a clear purpose.</strong></div></section>
    <section className="section"><div className="container editorial-grid"><Reveal><span className="eyebrow">Our point of view</span><h2>Marketing works better when the people shaping the message also understand the customer journey.</h2></Reveal><Reveal><p className="lead">GenerationsFix was built to connect the decisions that are often separated across strategy, brand, acquisition, website experience and measurement.</p><p>We work as a focused extension of client teams. That means asking direct questions, explaining tradeoffs and giving every priority a clear owner and purpose.</p><p>Our Miami base keeps us close to a diverse and fast-moving market. The same disciplined approach supports businesses serving South Florida and customers across the U.S.</p></Reveal></div></section>
    <section className="about-dual-images"><SiteImage src="/images/brand-studio.webp" loading="lazy" /><SiteImage src="/images/growth-system.webp" loading="lazy" /></section>
    <section className="dark-section section"><div className="container values"><article><span>Clarity</span><h3>Make priorities easy to understand</h3><p>Plain language, shared context and decisions the team can act on.</p></article><article><span>Craft</span><h3>Create for a business reason</h3><p>Thoughtful design that supports relevance, trust and action.</p></article><article><span>Partnership</span><h3>Keep experienced people close</h3><p>Direct collaboration, honest feedback and accountability without theater.</p></article></div></section>
    <section className="cinematic-cta compact"><SiteImage src="/images/miami-hero.webp" loading="lazy" /><div className="cinematic-cta-shade" /><div className="container"><span className="eyebrow light">Miami-based and nationally capable</span><h2>Start with the decision in front of you.</h2><Link className="button button-coral" to="/consultation/">Start a conversation</Link></div></section>
  </>;
}
