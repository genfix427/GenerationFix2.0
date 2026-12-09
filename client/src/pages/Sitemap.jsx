import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { services } from '../data/content';

const mainLinks = [
  ['Home', '/'], ['Services', '/services/'], ['About', '/about/'], ['Industries', '/industries/'],
  ['How we work', '/work/'], ['Engagements & pricing', '/pricing/'], ['Insights', '/blog/'],
  ['Contact', '/contact/'], ['Free consultation', '/consultation/']
];

export default function Sitemap() {
  return <><PageHero eyebrow="Navigate" title="Website sitemap" description="Find every important GenerationsFix page and digital marketing service from one place." path="/sitemap" /><section className="section"><div className="container html-sitemap"><div><h2>Main pages</h2><ul>{mainLinks.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul></div><div><h2>Digital marketing services</h2><ul>{services.map((service) => <li key={service.slug}><Link to={`/services/${service.slug}/`}>{service.title}</Link></li>)}</ul></div></div></section></>;
}
