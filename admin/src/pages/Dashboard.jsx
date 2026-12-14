import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Activity, BookOpenText, BriefcaseBusiness, CheckCircle2, Clock3, Globe2, Inbox, Mail, MessageSquareText, Plus, TimerReset, TrendingUp } from 'lucide-react';
import { Avatar, EmptyState, Progress } from '../components/CrmUi';
import { api, formatDate } from '../lib';

export default function Dashboard() {
  const { user, isCeo } = useOutletContext();
  const [data, setData] = useState(null);
  const [website, setWebsite] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/admin/crm/summary'),
      isCeo ? api.get('/admin/analytics/dashboard') : Promise.resolve(null)
    ]).then(([crmResponse,websiteResponse]) => {setData(crmResponse.data.data);setWebsite(websiteResponse?.data?.data||null);})
      .catch(err => setError(err.response?.data?.message || 'Dashboard data is unavailable.'));
  }, [isCeo]);
  if (error) return <div className="admin-error">{error}</div>;
  if (!data) return <div className="admin-loading">Loading your CRM workspace…</div>;

  const completion = data.tasks.total ? Math.round((data.tasks.done / data.tasks.total) * 100) : 0;
  const metrics = [
    [BriefcaseBusiness, isCeo ? 'Active projects' : 'My active projects', data.projects.active, `${data.projects.total} total`],
    [CheckCircle2, 'Completed tasks', data.tasks.done, `${completion}% completion rate`],
    [Clock3, 'In progress', data.tasks.inProgress, `${data.tasks.total} tasks in scope`],
    [TimerReset, 'Hours contributed', data.hours.toFixed(1), isCeo ? 'Across the organization' : 'Your recorded work']
  ];

  return <div className="crm-page">
    <div className="crm-hero compact">
      <div><span>{isCeo ? 'Executive overview' : 'Personal overview'}</span><h1>Good {new Date().getHours() < 12 ? 'morning' : 'to see you'}, {user.name.split(' ')[0]}.</h1><p>{isCeo ? 'A clear view of delivery, team momentum, and the work that needs attention.' : 'Your projects, assigned work, and recent team activity in one focused workspace.'}</p></div>
      <Link className="admin-button crm-primary" to="/projects"><Plus />New project</Link>
    </div>

    <section className="crm-metrics">{metrics.map(([Icon,label,value,note]) => <article key={label}>
      <div className="metric-icon"><Icon /></div><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
    </article>)}</section>

    {isCeo&&website&&<section className="business-pulse"><header><div><span>Website & growth pulse</span><h2>Live business operations</h2></div><Link to="/website">Open website overview</Link></header><div><Link to="/enquiries"><span><Inbox/></span><div><small>New enquiries</small><strong>{website.newEnquiries}</strong></div></Link><Link to="/contacts"><span><MessageSquareText/></span><div><small>Unread messages</small><strong>{website.newMessages}</strong></div></Link><Link to="/newsletter"><span><Mail/></span><div><small>Subscribers</small><strong>{website.totalSubscribers}</strong></div></Link><Link to="/services"><span><Globe2/></span><div><small>Published services</small><strong>{website.activeServices}</strong></div></Link><Link to="/blog"><span><BookOpenText/></span><div><small>Published articles</small><strong>{website.publishedBlogPosts||0}</strong></div></Link></div></section>}

    <div className="crm-dashboard-grid">
      <section className="crm-panel activity-panel">
        <header><div><span className="section-kicker">Live activity</span><h2>Recent contributions</h2></div><Link to="/projects">All projects</Link></header>
        {(data.recentUpdates||[]).length ? <div className="activity-feed">{(data.recentUpdates||[]).map(update => <article key={update._id}>
          <Avatar user={update.author} /><div><p><strong>{update.author?.name}</strong> logged work on <Link to={`/projects/${update.project?._id}`}>{update.project?.name}</Link></p><h3>{update.summary}</h3><span>{formatDate(update.workDate)} · {update.hours}h · {update.category}</span></div>
        </article>)}</div> : <EmptyState title="No contributions yet" text="Project updates will appear here as the team logs work." />}
      </section>

      <div className="crm-side-stack">
        <section className="crm-panel health-card"><div className="health-top"><span><TrendingUp /></span><div><small>Portfolio health</small><strong>{data.averageProgress}%</strong></div></div><Progress value={data.averageProgress} /><p>Average completion across visible projects.</p></section>
        <section className="crm-panel attention-card"><header><div><span className="section-kicker">Attention</span><h2>Work signals</h2></div><Activity /></header><div><span>Overdue tasks</span><strong className={data.tasks.overdue ? 'danger-text' : ''}>{data.tasks.overdue}</strong></div><div><span>Open tasks</span><strong>{data.tasks.total - data.tasks.done}</strong></div><div><span>Completed projects</span><strong>{data.projects.completed}</strong></div></section>
      </div>
    </div>
  </div>;
}
