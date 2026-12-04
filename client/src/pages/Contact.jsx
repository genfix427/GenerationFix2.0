import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import { api } from '../lib';

const contactCards = [
  { image:'/images/contact-phone.gif', icon:Clock3, label:'24/7 support', title:'+1 (786) 505-6525', href:'tel:+17865056525', note:'Facing an issue? We are here.' },
  { image:'/images/contact-support.gif', icon:MapPin, label:'Miami studio', title:'821 SW 2nd St #10', note:'Miami, FL 33130' },
  { image:'/images/contact-mail.gif', icon:Phone, label:'Book by phone', title:'+1 (786) 505-6525', href:'tel:+17865056525', note:'Call when you are ready to talk.' }
];

export default function Contact() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
  const [message, setMessage] = useState('');
  async function submit(values) { try { const { data } = await api.post('/contact', values); setMessage(data.message); reset(); } catch (e) { setMessage(e.response?.data?.message || 'Unable to send your message.'); } }
  return <>
    <PageHero eyebrow="Contact GenerationsFix" title="Let’s start with the real business question." description="Call, email, visit our Miami studio, or tell us what you are exploring through the form below." path="/contact" />
    <section className="contact-details-section"><div className="container">
      <div className="contact-card-grid">{contactCards.map(({ image, icon:Icon, label, title, href, note }) => <article className="contact-detail-card" key={label}><div className="contact-gif"><img src={image} alt="" /><span><Icon /></span></div><div><small>{label}</small>{href ? <a href={href}>{title}</a> : <address>{title}</address>}<p>{note}</p></div></article>)}</div>
      <div className="contact-email-band"><div><span className="mail-gif"><img src="/images/contact-mail.gif" alt="" /></span><div><small>Email our team</small><h2>Prefer to write? We’re listening.</h2></div></div><div className="contact-email-links"><a href="mailto:ruhan.syed@generationsfix.com">ruhan.syed@generationsfix.com</a><a href="mailto:genfix427@gmail.com">genfix427@gmail.com</a></div></div>
    </div></section>
    <section className="form-section standalone"><div className="container contact-layout"><div><span className="eyebrow">Send an enquiry</span><h2>Share the opportunity, challenge, or question.</h2><p>For project enquiries, partnerships, and general questions, use this form. For a detailed marketing request, the consultation form will help us respond faster.</p><div className="contact-direct"><a href="tel:+17865056525"><Phone /> Call +1 (786) 505-6525</a><a href="mailto:ruhan.syed@generationsfix.com"><Mail /> Email GenerationsFix</a></div></div><form className="consultation-form" onSubmit={handleSubmit(submit)}><label>Name<input required {...register('name')} autoComplete="name" /></label><label>Email<input required type="email" {...register('email')} autoComplete="email" /></label><label>Subject<input required {...register('subject')} /></label><label>Message<textarea required rows="6" {...register('message')} /></label><label className="consent"><input type="checkbox" required /> I agree to the privacy policy.</label>{message && <p className="form-note">{message}</p>}<button className="button" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'}</button></form></div></section>
  </>;
}
