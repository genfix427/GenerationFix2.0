import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { services } from '../data/content';

const images = ['/images/performance-marketing.webp', '/images/miami-hospitality.webp', '/images/growth-system.webp', '/images/brand-studio.webp', '/images/agency-team.webp', '/images/miami-hero.webp'];

export default function Services() {
  return <>
    <PageHero eyebrow="Miami digital marketing services" title="Expertise that works as one." description="Choose a focused engagement or connect search, paid media, social, content, email, and website experience into one accountable growth program." path="/services" />
    <section className="services-intro-visual"><div className="container"><div className="services-collage"><img src="/images/brand-studio.webp" alt="Digital design system" /><img src="/images/performance-marketing.webp" alt="Performance marketing strategy in action" /><div><span>{services.length} connected capabilities</span><strong>One Miami growth partner</strong></div></div><p className="services-local-intro">Built for businesses that need stronger search discovery in Miami, a more credible digital presence, and a clearer path from marketing activity to qualified opportunity.</p></div></section>
    <section className="section image-service-index"><div className="container">{services.map((service, index) => { const Icon = service.icon; return <Reveal key={service.slug}><Link className="image-service-row" to={`/services/${service.slug}/`}><div className="image-service-thumb"><img src={images[index % images.length]} alt={`${service.title} for Miami businesses`} loading="lazy" /></div><div className="image-service-main"><small>{service.category}</small><h2>{service.title}</h2><p>{service.short}</p></div><span className="image-service-open"><Icon /><Plus /></span></Link></Reveal>; })}</div></section>
  </>;
}
