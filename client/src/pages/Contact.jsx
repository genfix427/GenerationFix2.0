import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock3, Mail, MapPin, Phone, Plus } from 'lucide-react';
import Seo from '../components/Seo';
import SiteImage from '../components/SiteImage';
import { api } from '../lib';
import { trackLead } from '../lib/analytics';

const contactCards = [
  { className:'contact-card-address', image:'/images/miami-hero.webp', icon:MapPin, label:'Our Miami studio', title:'915 NW 1st Avenue T604', note:'Miami, FL 33136', href:'https://www.google.com/maps/search/?api=1&query=915+NW+1st+Avenue+T604+Miami+FL+33136', action:'Open in Maps', external:true },
  { className:'contact-card-support', image:'/images/agency-team.webp', icon:Clock3, label:'24/7 phone support', title:'Help when you need it.', note:'Existing clients can call our team at any time for urgent support.', href:'tel:+17865056525', action:'Call support' },
  { className:'contact-card-phone', image:'/images/performance-marketing.webp', icon:CalendarCheck, label:'Book by phone', title:'+1 (786) 505-6525', note:'A direct conversation is often the fastest way forward.', href:'tel:+17865056525', action:'Start a conversation' },
  { className:'contact-card-email', image:'/images/brand-studio.webp', icon:Mail, label:'Email our team', title:'Prefer to write?', note:'Send the context and we will respond thoughtfully.', href:'mailto:support@generationsfix.com', action:'Email GenerationsFix' }
];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
  const [message, setMessage] = useState('');
  async function submit(values) { setMessage(''); try { const { data } = await api.post('/contact', values); trackLead('contact_form'); setMessage(data.message); reset(); } catch (e) { setMessage(e.response?.data?.message || 'Unable to send your message. Please call +1 (786) 505-6525.'); } }
  return <>
    <Seo path="/contact" />
    <section className="contact-hero-premium">
      <div className="contact-hero-image"><SiteImage src="/images/miami-hospitality.webp" loading="eager" fetchPriority="high" /><div /></div>
      <div className="container contact-hero-content"><div><span className="eyebrow light">Your Miami growth partner</span><h1>Start with the<br /><em>business goal.</em></h1><p>Tell us what you want to improve and where progress has slowed. We’ll bring a Miami market perspective, experienced attention and a practical recommendation.</p><div className="contact-hero-actions"><a className="button button-coral" href="tel:+17865056525"><Phone /> Call +1 (786) 505-6525</a><a className="button button-ghost" href="mailto:support@generationsfix.com"><Mail /> Email our team</a></div></div></div>
      <div className="contact-hero-note"><span>Miami, Florida</span><strong>Independent thinking.<br />Personal partnership.</strong></div>
    </section>

    <section className="section contact-bento-section"><div className="container">
      <div className="contact-section-heading"><span className="eyebrow">Choose the easiest way to reach us</span><h2>Direct access.<br />No complicated handoffs.</h2><p>Call, email, visit our Miami studio or send a project brief. Your message reaches the team responsible for reviewing it.</p></div>
      <div className="contact-bento">{contactCards.map(({ className, image, icon:Icon, label, title, note, href, action, external }) => <article className={`contact-photo-card ${className}`} key={label}><SiteImage src={image} loading="lazy" /><div className="contact-photo-shade" /><div className="contact-photo-top"><span><Icon /></span><small>{label}</small></div><div className="contact-photo-copy"><h3>{title}</h3><p>{note}</p><a href={href} {...(external ? { target:'_blank', rel:'noreferrer' } : {})}>{action}<Plus /></a></div></article>)}</div>
      <div className="contact-email-strip"><div><span><Mail /></span><div><small>Write to us directly</small><strong>One inbox. One responsive team.</strong></div></div><div><a href="mailto:support@generationsfix.com">support@generationsfix.com</a></div></div>
    </div></section>

    <section className="contact-form-premium"><div className="container contact-form-premium-grid">
      <div className="contact-form-story"><SiteImage src="/images/growth-system.webp" loading="lazy" /><div className="contact-form-story-shade" /><div><span className="eyebrow light">Start with useful context</span><h2>Tell us what you want to change.</h2><p>For project inquiries, partnerships or general questions, share the essentials below. We’ll review your message and respond with a useful next step.</p><div className="contact-form-facts"><span><Clock3 /> 24/7 phone support</span><span><MapPin /> Miami, Florida</span></div></div></div>
      <form className="consultation-form contact-form-elevated" onSubmit={handleSubmit(submit)}><div className="form-title"><small>Project inquiry</small><h2>How can we help?</h2><p>Fields marked with an asterisk are required.</p></div><div className="form-grid"><label>Full name *<input required minLength="2" {...register('name')} autoComplete="name" placeholder="Your name" /></label><label>Business email *<input required type="email" {...register('email')} autoComplete="email" placeholder="you@company.com" /></label><label className="full">Subject *<input required minLength="2" {...register('subject')} placeholder="What would you like to discuss?" /></label><label className="full">Message *<textarea required minLength="10" rows="6" {...register('message')} placeholder="Share the goal, current challenge, timeline or any context that will help us understand the request." /></label><label className="consent full"><input type="checkbox" required /><span>I agree to the <Link to="/privacy/">privacy policy</Link> and consent to being contacted about this request.</span></label></div>{message && <p className="form-note" role="status" aria-live="polite">{message}</p>}<button className="button submit-button" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send your inquiry'}</button></form>
    </div></section>
  </>;
}
