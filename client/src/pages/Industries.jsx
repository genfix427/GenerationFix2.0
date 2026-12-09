import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageHero from '../components/PageHero';
import { industries } from '../data/content';

const descriptions = [
  'Create preference before the booking, increase direct demand, and build a guest journey that stays consistent from local discovery to return visit.',
  'Connect neighborhood intent, property stories, reputation, and responsive lead follow-up across a high-consideration Miami buying journey.',
  'Turn expertise into trust through clear positioning, useful content, local authority, and a digital experience built for serious buyers.',
  'Build an approachable, privacy-conscious presence that helps Miami customers understand services and take a confident next step.',
  'Capture urgent local demand, strengthen review visibility, and create a dependable path from search and maps to a qualified booking.',
  'Unite acquisition, merchandising, retention, and customer insight across Miami and wider US markets in one measured growth loop.'
];
const visuals = ['/images/miami-hospitality.webp', '/images/miami-hero.webp', '/images/agency-team.webp', '/images/growth-system.webp', '/images/performance-marketing.webp', '/images/brand-studio.webp'];

export default function Industries() {
  return <>
    <PageHero eyebrow="Miami industry expertise" title="Market context changes the answer." description="We adapt the growth system to the buying journey, local search behavior, competitive pressure, and operating realities of your category." path="/industries" />
    <section className="industry-page-lead"><img src="/images/miami-hospitality.webp" alt="Miami hospitality business serving guests" /><div className="container"><span><MapPin /> Miami-Dade and South Florida</span><h2>Built close to the businesses, people, and energy that make this market move.</h2><p>From tourism and real estate to professional services, health, home services, and commerce, every category needs its own path from visibility to trust.</p></div></section>
    <section className="section"><div className="container industry-image-cards">{industries.map((industry, index) => <article key={industry}><div className="industry-card-image"><img src={visuals[index]} alt={`${industry} business growth in Miami`} loading="lazy" /></div><div><span className="industry-location">Miami growth perspective</span><h2>{industry}</h2><p>{descriptions[index]}</p><Link className="button button-outline" to="/consultation/">Discuss your market</Link></div></article>)}</div></section>
    <section className="industry-service-area"><div className="container"><div><span className="eyebrow light">Local knowledge, wider capability</span><h2>Miami-based. Ready for growth across the USA.</h2></div><p>We support local companies that depend on neighborhood visibility as well as Miami businesses expanding into regional and national markets.</p><Link className="button button-coral" to="/contact/">Talk with the Miami team</Link></div></section>
  </>;
}
