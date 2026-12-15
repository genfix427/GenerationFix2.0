import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';
import SiteImage from '../components/SiteImage';
import { industries } from '../data/content';

const descriptions = [
  'Build trust before the booking, support direct demand and create a guest journey that stays consistent from local discovery through a return visit.',
  'Connect neighborhood intent, property stories, reputation and responsive follow-up across a high-consideration buying journey.',
  'Turn expertise into trust through clear positioning, useful content, local authority and a digital experience built for serious buyers.',
  'Build an approachable, privacy-conscious presence that helps Miami customers understand services and take a confident next step.',
  'Capture urgent local demand, strengthen review visibility and create a dependable path from search and maps to a qualified booking.',
  'Connect acquisition, merchandising, retention and customer insight across Miami and wider U.S. markets.'
];
const visuals = ['/images/miami-hospitality.webp', '/images/miami-hero.webp', '/images/agency-team.webp', '/images/growth-system.webp', '/images/performance-marketing.webp', '/images/brand-studio.webp'];

export default function Industries() {
  return <>
    <PageHero eyebrow="Miami industry expertise" title="The customer journey changes by industry." description="We adapt the strategy to your buying cycle, local search behavior, competitive pressure and operational reality." path="/industries" />
    <section className="industry-page-lead"><SiteImage src="/images/miami-hospitality.webp" /><div className="container"><span><MapPin /> Miami-Dade and South Florida</span><h2>Built close to the businesses and people that move this market.</h2><p>Tourism, real estate, professional services, health, home services and commerce each require a different path from visibility to trust.</p></div></section>
    <section className="section"><div className="container industry-image-cards">{industries.map((industry, index) => <article key={industry}><div className="industry-card-image"><SiteImage src={visuals[index]} loading="lazy" /></div><div><span className="industry-location">Miami growth perspective</span><h2>{industry}</h2><p>{descriptions[index]}</p><Link className="button button-outline" to="/consultation/">Discuss your market</Link></div></article>)}</div></section>
    <section className="industry-service-area"><div className="container"><div><span className="eyebrow light">Local knowledge and wider capability</span><h2>Miami-based. Ready to support growth across the U.S.</h2></div><p>We help local companies strengthen neighborhood visibility and support businesses expanding into regional or national markets.</p><Link className="button button-coral" to="/contact/">Talk with the Miami team</Link></div></section>
  </>;
}
