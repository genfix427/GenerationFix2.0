import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SiteImage from '../components/SiteImage';

export default function About() {
  return <>
    <PageHero eyebrow="About GenerationsFix" title="A Miami agency for the next stage of growth." description="We bring strategic clarity, creative craft, media, and technical discipline together so marketing becomes a connected business system." path="/about" />
    <section className="about-image-lead"><SiteImage src="/images/agency-team.webp" /><div className="container"><span><MapPin /> Miami, Florida</span><strong>One room. One direction. Better work.</strong></div></section>
    <section className="section"><div className="container editorial-grid"><Reveal><span className="eyebrow">Our point of view</span><h2>Growth gets harder when every channel has a different owner and a different version of the truth.</h2></Reveal><Reveal><p className="lead">GenerationsFix was shaped around a simple idea: the best digital work happens when brand, demand, experience, operations, and measurement are considered together.</p><p>We work as a focused extension of client teams—asking direct questions, making priorities visible, and building systems that can improve over time. The result is less fragmentation and more confidence in what happens next.</p><p>Being based in Miami keeps us close to a market where local reputation, cultural relevance, speed, and personal relationships have real commercial weight.</p></Reveal></div></section>
    <section className="about-dual-images"><SiteImage src="/images/brand-studio.webp" loading="lazy" /><SiteImage src="/images/growth-system.webp" loading="lazy" /></section>
    <section className="dark-section section"><div className="container values"><article><span>Clarity</span><h3>Make the priorities visible</h3><p>Plain language, shared context, and decisions teams can act on.</p></article><article><span>Craft</span><h3>Create with a commercial purpose</h3><p>Design and creative thinking in service of relevance, trust, and action.</p></article><article><span>Partnership</span><h3>Keep senior thinking close</h3><p>Honest collaboration, direct access, and accountability without theater.</p></article></div></section>
    <section className="cinematic-cta compact"><SiteImage src="/images/miami-hero.webp" loading="lazy" /><div className="cinematic-cta-shade" /><div className="container"><span className="eyebrow light">Miami-based, nationally capable</span><h2>Let’s make the next decision a strong one.</h2><Link className="button button-coral" to="/consultation/">Start a conversation</Link></div></section>
  </>;
}
