import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MapPin } from 'lucide-react';
import Seo from '../components/Seo';
import ConsultationForm from '../components/ConsultationForm';
import SiteImage from '../components/SiteImage';
import { getServiceContent, services } from '../data/content';
import { getSiteImage } from '../data/images';
import NotFound from './NotFound';

const serviceVisuals = ['/images/performance-marketing.webp', '/images/miami-hospitality.webp', '/images/growth-system.webp', '/images/brand-studio.webp', '/images/agency-team.webp', '/images/miami-hero.webp'];

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceContent(slug);
  if (!service) return <NotFound />;
  const Icon = service.icon;
  const image = service.image || serviceVisuals[services.indexOf(service) % serviceVisuals.length];
  const seoImage = service.seoImage || image;
  const imageMetadata = getSiteImage(image);
  return <>
    <Seo title={service.h1 || service.title} description={service.short} path={`/services/${slug}`} image={seoImage} imageAlt={imageMetadata?.alt} />
    <section className="service-hero service-hero-image"><SiteImage src={image} loading="eager" fetchPriority="high" /><div className="service-hero-shade" /><div className="container service-hero-grid"><div><span className="eyebrow light">{service.category}</span><h1>{service.h1 || service.title}</h1><p>{service.short}</p><a className="button button-coral" href="#enquire">Discuss this service</a></div><div className="service-hero-icon"><Icon /></div></div></section>
    <section className="service-miami-lens"><div className="container"><span><MapPin /> Miami market perspective</span><p>{service.marketLens || 'We account for local discovery, mobile customer behavior, reputation signals and the pace of a competitive Miami market.'}</p><a href="#enquire">Request a tailored recommendation</a></div></section>
    <section className="service-visual-break"><SiteImage src="/images/agency-team.webp" loading="lazy" /><div><span>Senior thinking, close to the work</span><strong>Built with you—not handed off.</strong></div></section>
    {service.seoContent && <section className="section service-seo-copy"><div className="container"><span className="eyebrow">{service.seoContent.eyebrow}</span><h2>{service.seoContent.heading}</h2>{service.seoContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>}
    {service.relatedLinks?.length > 0 && <section className="section service-related-copy"><div className="container"><span className="eyebrow">Connected services</span><h2>Strengthen the channels around this work.</h2>{service.relatedLinks.map((link) => <p key={link.slug}>{link.before}<Link to={`/services/${link.slug}/`}>{link.label}</Link>{link.after}</p>)}</div></section>}
    <section className="section"><div className="container detail-grid"><div><span className="eyebrow">What the engagement covers</span><h2>{service.processHeading}</h2><p className="lead">{service.engagementIntro || 'We begin with the customer and business context then shape the work around the decisions that matter most.'}</p><h3 className="subhead">Typical deliverables</h3><ul className="deliverables">{service.deliverables.map((item) => <li key={item}><CheckCircle2 />{item}</li>)}</ul><h3 className="subhead">How we work</h3><p>{service.howWeWork || 'Discovery creates a shared baseline. A focused roadmap sets priorities while regular reviews turn performance into the next decision.'}</p></div><aside className="outcome-card"><small>Designed to help you</small><h3>Turn focused work into useful progress.</h3><ul>{(service.outcomes || ['Focus investment around customer intent', 'Build a more consistent market presence', 'Create accountable measurement', 'Give the team a clearer operating rhythm']).map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></aside></div></section>
    <section id="enquire" className="form-section"><div className="container form-layout"><div><span className="eyebrow">Let’s talk</span><h2>Tell us what you want to improve.</h2><p>Share the goal, the current challenge and any useful context. We’ll respond with a practical next step rather than a generic sales pitch.</p><p className="service-contact-link">Ready to discuss the wider opportunity? <Link to="/contact/">Get a free consultation</Link> with our Miami team.</p><Link className="inline-link" to="/services/">Explore another service</Link></div><ConsultationForm selectedService={slug} /></div></section>
  </>;
}
