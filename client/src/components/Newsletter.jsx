import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LoaderCircle, MailPlus } from 'lucide-react';
import { api } from '../lib';

export default function Newsletter() {
  const [email, setEmail] = useState(''); const [state, setState] = useState('idle'); const [message, setMessage] = useState('');
  async function submit(e) { e.preventDefault(); setState('loading'); try { const { data } = await api.post('/newsletter/subscribe', { email, consent: true, source: 'website' }); setMessage(data.message); setState('success'); setEmail(''); } catch (err) { setMessage(err.response?.data?.message || 'We could not complete your subscription. Please try again.'); setState('error'); } }
  return <section className="newsletter"><div className="container newsletter-inner"><div><span className="eyebrow light">Useful and occasional</span><h2>Practical ideas for better digital growth.</h2><p>Clear guidance for Miami businesses and U.S. marketing teams. No daily noise. Unsubscribe at any time.</p></div><form onSubmit={submit}><label htmlFor="newsletter-email" className="sr-only">Business email</label><div className="newsletter-field"><input id="newsletter-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your business email" autoComplete="email" /><button aria-label="Subscribe to the newsletter" disabled={state === 'loading'}>{state === 'loading' ? <LoaderCircle className="spin" /> : <MailPlus />}</button></div><label className="consent"><input required type="checkbox" /><span>I agree to receive marketing emails and accept the <Link to="/privacy/">privacy policy</Link>.</span></label>{message && <p className={`form-note ${state}`} role="status" aria-live="polite">{state === 'success' && <CheckCircle2 />} {message}</p>}</form></div></section>;
}
