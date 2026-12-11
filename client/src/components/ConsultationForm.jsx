import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { CheckCircle2, LoaderCircle, ShieldCheck } from 'lucide-react';
import { api } from '../lib';
import { trackLead } from '../lib/analytics';
import { services } from '../data/content';

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name').max(100),
  businessName: z.string().min(2, 'Please enter your business name').max(120),
  email: z.email('Enter a valid business email'), phone: z.string().min(7, 'Enter a valid phone number').max(30),
  websiteUrl: z.union([z.literal(''), z.url('Use a full URL, including https://')]).optional(),
  location: z.string().min(2, 'Enter your business location').max(120),
  service: z.string().min(1, 'Choose a service'), budget: z.string().min(1, 'Choose a budget range'),
  goals: z.string().min(10, 'Tell us a little more about your goal').max(1000),
  preferredContact: z.enum(['email', 'phone', 'video']), consent: z.literal(true, { error: 'Consent is required' }),
  company: z.string().max(0).optional()
});

export default function ConsultationForm({ selectedService = '' }) {
  const [result, setResult] = useState(null);
  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { service: selectedService, preferredContact: 'email', websiteUrl: '', company: '' } });
  useEffect(() => { if (selectedService) setValue('service', selectedService); }, [selectedService, setValue]);
  async function submit(values) { setResult(null); try { const { data } = await api.post('/enquiries', values); trackLead('consultation_form'); setResult({ ok: true, message: data.message, ref: data.data?.referenceId }); reset({ service: selectedService, preferredContact: 'email', websiteUrl: '', company: '' }); } catch (err) { setResult({ ok: false, message: err.response?.data?.message || 'Your request could not be sent. Please try again or call +1 (786) 505-6525.' }); } }
  if (result?.ok) return <div className="success-panel"><CheckCircle2 /><span className="eyebrow">Request received</span><h2>Thank you. We’ll take it from here.</h2><p>{result.message}</p>{result.ref && <p className="reference">Reference: <strong>{result.ref}</strong></p>}<button className="text-button" onClick={() => setResult(null)}>Send another request</button></div>;
  const fieldError = name => errors[name] && <span className="field-error">{errors[name].message}</span>;
  return <form className="consultation-form" onSubmit={handleSubmit(submit)} noValidate>
    <div className="form-grid">
      <label>Full name<input {...register('fullName')} placeholder="Jordan Lee" autoComplete="name" />{fieldError('fullName')}</label>
      <label>Business name<input {...register('businessName')} placeholder="Your company" autoComplete="organization" />{fieldError('businessName')}</label>
      <label>Business email<input {...register('email')} type="email" placeholder="jordan@company.com" autoComplete="email" />{fieldError('email')}</label>
      <label>Phone with country code<input {...register('phone')} type="tel" placeholder="+1 305 ..." autoComplete="tel" />{fieldError('phone')}</label>
      <label>Website <span>(optional)</span><input {...register('websiteUrl')} type="url" placeholder="https://" />{fieldError('websiteUrl')}</label>
      <label>Business location<input {...register('location')} placeholder="Miami, FL" />{fieldError('location')}</label>
      <label>Service<select {...register('service')}><option value="">Select a service</option>{services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select>{fieldError('service')}</label>
      <label>Monthly marketing budget<select {...register('budget')}><option value="">Select a range</option><option>$2,500–$5,000</option><option>$5,000–$10,000</option><option>$10,000–$25,000</option><option>$25,000+</option><option>Not sure yet</option></select>{fieldError('budget')}</label>
      <label>Preferred contact<select {...register('preferredContact')}><option value="email">Email</option><option value="phone">Phone</option><option value="video">Video call</option></select>{fieldError('preferredContact')}</label>
      <label className="full">What would you like to achieve?<textarea {...register('goals')} rows="5" placeholder="Tell us about the opportunity, current challenges, and what a successful outcome looks like." />{fieldError('goals')}</label>
      <input className="honey" tabIndex="-1" autoComplete="off" {...register('company')} aria-hidden="true" />
      <label className="consent full"><input type="checkbox" {...register('consent')} /><span>I agree to the <Link to="/privacy/">privacy policy</Link> and consent to being contacted about this request.{fieldError('consent')}</span></label>
    </div>
    {result && !result.ok && <p className="form-note error" role="alert">{result.message}</p>}
    <button className="button submit-button" disabled={isSubmitting}>{isSubmitting ? <><LoaderCircle className="spin" /> Sending securely…</> : 'Request my consultation'}</button>
    <p className="secure-note"><ShieldCheck /> Your information is encrypted in transit and used only to respond to your request.</p>
  </form>;
}
