import { useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity, Bell, BriefcaseBusiness, CheckSquare2, Gauge, Globe2, Inbox, LayoutDashboard, LogOut,
  Mail, Menu, MessageSquareText, Moon, Sun, Users, X
} from 'lucide-react';
import Logo from '../components/Logo';
import { Avatar } from '../components/CrmUi';
import { api, isCeo } from '../lib';

const crmLinks = [
  [Gauge, 'Overview', '/'],
  [BriefcaseBusiness, 'Projects', '/projects'],
  [CheckSquare2, 'Tasks & todos', '/tasks']
];
const businessLinks = [
  [LayoutDashboard, 'Website overview', '/website'],
  [Inbox, 'Enquiries', '/enquiries'],
  [MessageSquareText, 'Contact inbox', '/contacts'],
  [Mail, 'Newsletter', '/newsletter'],
  [Globe2, 'Services', '/services']
];

function NavGroup({ label, links, close }) {
  return <div className="nav-group"><span>{label}</span>{links.map(([Icon, text, route]) =>
    <NavLink key={route} end={route === '/'} to={route} onClick={close}><Icon />{text}</NavLink>
  )}</div>;
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem('admin-theme') === 'dark');
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const publicUrl = import.meta.env.VITE_SITE_URL || (import.meta.env.DEV ? 'http://localhost:5173/' : '/');
  const executive = isCeo(user);
  const context = useMemo(() => ({ user, isCeo: executive }), [user, executive]);

  useEffect(() => {
    api.get('/auth/me').then(response => setUser(response.data.data)).catch(() => setAuthError(true));
  }, []);
  useEffect(() => {
    document.body.classList.toggle('admin-dark', dark);
    localStorage.setItem('admin-theme', dark ? 'dark' : 'light');
    return () => document.body.classList.remove('admin-dark');
  }, [dark]);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => { if (authError) navigate('/login', { replace: true }); }, [authError, navigate]);

  async function logout() { await api.post('/auth/logout').catch(() => {}); navigate('/login'); }
  if (!user) return <div className="admin-boot"><span className="boot-pulse" />Preparing your workspace…</div>;

  return <div className="admin-shell crm-shell">
    {open && <button className="nav-scrim" onClick={() => setOpen(false)} aria-label="Close navigation" />}
    <aside className={`primary-sidebar ${open ? 'open' : ''}`}>
      <div className="admin-logo"><Logo light /><button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div>
      <div className="workspace-label"><span>CRM workspace</span><strong>{executive ? 'Executive access' : 'Employee access'}</strong></div>
      <nav>
        <NavGroup label="Workspace" links={crmLinks} close={() => setOpen(false)} />
        {executive && <NavGroup label="Website & growth" links={businessLinks} close={() => setOpen(false)} />}
        {executive && <NavGroup label="Administration" links={[[Users, 'User management', '/users'], [Activity, 'Activity log', '/activity']]} close={() => setOpen(false)} />}
      </nav>
      <a className="view-site" href={publicUrl}><Globe2 />View public website</a>
      <button className="admin-logout" onClick={logout}><LogOut /> Sign out</button>
    </aside>
    <div className="admin-main">
      <header>
        <button className="admin-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button>
        <div className="header-identity"><small>GenerationsFix CRM</small><strong>{executive ? 'Executive command center' : 'My work center'}</strong></div>
        <div className="admin-head-actions">
          <button onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun /> : <Moon />}</button>
          <button aria-label="Notifications"><Bell /></button>
          <div className="current-user"><Avatar user={user} /><span><strong>{user.name}</strong><small>{executive ? 'CEO admin' : user.jobTitle || 'Employee admin'}</small></span></div>
        </div>
      </header>
      <main><Outlet context={context} /></main>
    </div>
  </div>;
}
