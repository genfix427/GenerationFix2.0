import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, BriefcaseBusiness, Gauge, Inbox, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from '../components/Logo';
import { api } from '../lib';

const links = [[Gauge, 'Overview', '/'], [Inbox, 'Enquiries', '/enquiries'], [BriefcaseBusiness, 'Services', '/services']];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem('admin-theme') === 'dark');
  const navigate = useNavigate();
  const publicUrl = import.meta.env.VITE_SITE_URL || (import.meta.env.DEV ? 'http://localhost:5173/' : '/');
  useEffect(() => { document.body.classList.toggle('admin-dark', dark); localStorage.setItem('admin-theme', dark ? 'dark' : 'light'); return () => document.body.classList.remove('admin-dark'); }, [dark]);
  async function logout() { await api.post('/auth/logout').catch(() => {}); navigate('/login'); }
  return <div className="admin-shell"><aside className={open ? 'open' : ''}><div className="admin-logo"><Logo light /><button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div><nav>{links.map(([Icon, label, route]) => <NavLink key={route} end={route === '/'} to={route} onClick={() => setOpen(false)}><Icon />{label}</NavLink>)}</nav><a className="view-site" href={publicUrl}>View public website</a><button className="admin-logout" onClick={logout}><LogOut /> Sign out</button></aside><div className="admin-main"><header><button className="admin-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button><div><small>GenerationsFix</small><strong>Admin workspace</strong></div><div className="admin-head-actions"><button onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun /> : <Moon />}</button><button aria-label="Notifications"><Bell /></button><span className="avatar">GF</span></div></header><main><Outlet /></main></div></div>;
}
