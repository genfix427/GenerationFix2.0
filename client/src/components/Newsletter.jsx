import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { api } from '../lib';

export default function Newsletter() {
  const [email, setEmail] = useState(''); const [state, setState] = useState('idle'); const [message, setMessage] = useState('');
  async function submit(e) { e.preventDefault(); setState('loading'); try { const { data } = await api.post('/newsletter/subscribe', { email, consent: true, source: 'website' }); setMessage(data.message); setState('success'); setEmail(''); } catch (err) { setMessage(err.response?.data?.message || 'We could not complete your subscription. Please try again.'); setState('error'); } }
  return <section className="newsletter"><div className="container newsletter-inner"><div><span className="eyebrow light">Useful, not noisy</span><h2>A sharper view of digital growth.</h2><p>Practical ideas for marketing leaders, delivered occasionally. Unsubscribe anytime.</p></div><form onSubmit={submit}><label htmlFor="newsletter-email" className="sr-only">Business email</label><div className="newsletter-field"><input id="newsletter-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your business email" /><button aria-label="Subscribe" disabled={state === 'loading'}>{state === 'loading' ? <LoaderCircle className="spin" /> : <ArrowUpRight />}</button></div><label className="consent"><input required type="checkbox" /> I agree to receive marketing emails and accept the privacy policy.</label>{message && <p className={`form-note ${state}`}>{state === 'success' && <CheckCircle2 />} {message}</p>}</form></div></section>;
}
