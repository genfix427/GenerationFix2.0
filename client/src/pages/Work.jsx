import { Link } from 'react-router-dom';
import { BarChart3, Compass, PanelsTopLeft, Workflow } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SiteImage from '../components/SiteImage';

const pillars = [
  { icon: Compass, title: 'Start with the business question', text: 'We clarify the customer, buying journey, competitive pressure and decision the work needs to influence.' },
  { icon: PanelsTopLeft, title: 'Build one connected experience', text: 'Brand, content, acquisition, website experience and follow-up are designed to reinforce each other.' },
  { icon: BarChart3, title: 'Measure what informs action', text: 'Reporting stays focused on qualified demand, conversion quality and the evidence needed for the next investment decision.' }
];

const operatingRhythm = [
  ['Discovery and baseline', 'Business context, customer signals, market visibility, channel performance and operational constraints become one shared view.'],
  ['Focused roadmap', 'The team agrees on priorities, accountable owners, timing and a useful definition of success.'],
  ['Integrated delivery', 'Strategy stays close to creative and technical execution so decisions remain connected.'],
  ['Learning and iteration', 'Regular reviews turn performance into clearer priorities, stronger creative and a better customer journey.']
];

export default function Work() {
  return <>
    <PageHero eyebrow="How we work" title="Strategy that stays close to execution." description="GenerationsFix brings the business question, customer experience, creative work, media and measurement into one accountable process." path="/work" />
    <section className="work-gallery" aria-label="GenerationsFix capabilities in practice"><figure className="work-gallery-large"><SiteImage src="/images/brand-studio.webp" /><figcaption><span>Brand expression</span><strong>Distinctive enough to be remembered. Clear enough to be understood.</strong></figcaption></figure><figure><SiteImage src="/images/performance-marketing.webp" /><figcaption><span>Demand systems</span><strong>Creative and media working toward the same conversion.</strong></figcaption></figure><figure><SiteImage src="/images/growth-system.webp" /><figcaption><span>Growth technology</span><strong>Customer signals connected to practical follow-up.</strong></figcaption></figure></section>

    <section className="section approach-section"><div className="container"><div className="section-heading editorial-heading"><div><span className="eyebrow">Our working principles</span><h2>Fewer handoffs.<br />Better decisions.</h2></div><p>Strong work is more than a list of deliverables. It should make the business easier to discover, understand, trust and choose.</p></div><div className="approach-pillar-grid">{pillars.map(({ icon: Icon, title, text }) => <Reveal key={title}><article><span><Icon /></span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

    <section className="dark-section section work-rhythm"><div className="container work-rhythm-grid"><Reveal><span className="eyebrow light">A senior-led working rhythm</span><h2>Clear from the first question to the next decision.</h2><p>Every engagement reflects the opportunity, internal capacity and pace of the business. You know what is happening, why it matters and what comes next.</p><Link className="button button-coral" to="/consultation/">Discuss your growth challenge</Link></Reveal><div className="work-rhythm-list">{operatingRhythm.map(([title, text]) => <Reveal key={title}><article><Workflow /><div><h3>{title}</h3><p>{text}</p></div></article></Reveal>)}</div></div></section>

    <section className="section honest-work-note"><div className="container"><span className="eyebrow">A clear publishing standard</span><h2>Real work deserves real context.</h2><p>We do not publish invented logos, testimonials or performance claims. Approved case studies will explain the business challenge, work completed and evidence needed to understand the result.</p><Link className="button button-outline" to="/contact/">Ask how we would approach your business</Link></div></section>
  </>;
}
