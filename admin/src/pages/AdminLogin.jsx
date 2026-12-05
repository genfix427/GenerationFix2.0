import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole } from 'lucide-react';
import Logo from '../components/Logo';
import { api } from '../lib';

export default function AdminLogin() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState('');
  const navigate = useNavigate();
  async function submit(values) { setError(''); try { const response = await api.post('/auth/login', values); if (response.data?.success !== true || !response.data?.data?.user) throw new Error('The admin API is not connected. Check the Render API rewrite.'); navigate('/'); } catch (e) { setError(e.response?.data?.message || e.message || 'Unable to sign in.'); } }
  return <div className="login-page"><div className="login-visual"><div><span>GenerationsFix</span><strong>One secure workspace for your growth operations.</strong></div></div><div className="login-card"><Logo /><div className="login-icon"><LockKeyhole /></div><h1>Welcome back</h1><p>Sign in to manage GenerationsFix.</p><form onSubmit={handleSubmit(submit)}><label>Email<input {...register('email')} type="email" required autoComplete="email" /></label><label>Password<input {...register('password')} type="password" required autoComplete="current-password" /></label>{error && <p className="form-note error">{error}</p>}<button className="admin-button login-submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in securely'}</button></form></div></div>;
}
