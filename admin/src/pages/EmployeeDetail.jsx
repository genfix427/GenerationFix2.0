import { useEffect, useState } from 'react';
import { Link, Navigate, useOutletContext, useParams } from 'react-router-dom';
import { Activity, AlertTriangle, BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, TimerReset } from 'lucide-react';
import { Avatar, EmptyState, ErrorNotice, Progress, StatusBadge } from '../components/CrmUi';
import { api, formatDate } from '../lib';

const activityLabel = action => ({
  'auth.login': 'Signed in to the CRM', 'crm.project.create': 'Created a project', 'crm.project.update': 'Updated a project',
  'crm.task.create': 'Created an assignment', 'crm.task.update': 'Updated a task', 'crm.contribution.create': 'Logged a contribution',
  'crm.contribution.update': 'Edited a contribution', 'crm.contribution.delete': 'Deleted a contribution'
}[action] || String(action || 'Activity recorded').replaceAll('.', ' '));

export default function EmployeeDetail() {
  const { isCeo } = useOutletContext();
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('tasks');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCeo) return;
    setData(null);setError('');
    api.get(`/admin/crm/employees/${id}`).then(response => setData(response.data.data))
      .catch(err => setError(err.response?.data?.message || 'Unable to load this employee.'));
  }, [id, isCeo]);

  if (!isCeo) return <Navigate to="/" replace />;
  if (error) return <div className="crm-page"><Link className="back-link" to="/employees">Back to employees</Link><ErrorNotice message={error} /></div>;
  if (!data) return <div className="admin-loading">Preparing employee performance…</div>;

  const { employee, metrics, tasks, contributions, projects, activity } = data;
  const tabs = [['tasks', 'Assigned work', tasks.length], ['contributions', 'Contribution log', contributions.length], ['projects', 'Projects', projects.length], ['activity', 'CRM activity', activity.length]];

  return <div className="crm-page employee-detail-page">
    <Link className="back-link" to="/employees">Back to employees</Link>
    <section className="employee-profile-hero">
      <div className="employee-profile-main"><Avatar user={employee} size="lg" /><div><span>Employee delivery profile</span><h1>{employee.name}</h1><p>{employee.jobTitle || 'Employee admin'} · {employee.email}</p></div></div>
      <div className="employee-profile-state"><StatusBadge value={employee.active ? 'active' : 'inactive'} /><small>Last sign in</small><strong>{formatDate(employee.lastLoginAt, 'Never')}</strong></div>
    </section>
    <section className="employee-detail-metrics">
      <article><span><CheckCircle2 /></span><div><small>Task completion</small><strong>{metrics.tasks.completionRate}%</strong><p>{metrics.tasks.done} of {metrics.tasks.total} completed</p></div></article>
      <article><span><Clock3 /></span><div><small>Active workload</small><strong>{metrics.tasks.todo + metrics.tasks.inProgress + metrics.tasks.review}</strong><p>{metrics.tasks.inProgress} in progress · {metrics.tasks.review} review</p></div></article>
      <article className={metrics.tasks.overdue ? 'attention' : ''}><span><AlertTriangle /></span><div><small>Overdue work</small><strong>{metrics.tasks.overdue}</strong><p>Open items past due date</p></div></article>
      <article><span><TimerReset /></span><div><small>Contribution hours</small><strong>{metrics.contributions.hours.toFixed(1)}h</strong><p>{metrics.contributions.last30Hours.toFixed(1)}h in the last 30 days</p></div></article>
      <article><span><BriefcaseBusiness /></span><div><small>Project portfolio</small><strong>{metrics.projects.active}/{metrics.projects.total}</strong><p>{metrics.projects.averageProgress}% average progress</p></div></article>
    </section>
    <div className="employee-detail-grid">
      <section className="crm-panel employee-delivery-card"><header><div><span className="section-kicker">Delivery signal</span><h2>Completion and contribution</h2></div></header><div><div className="employee-large-progress"><span>Assignment completion</span><strong>{metrics.tasks.completionRate}%</strong><Progress value={metrics.tasks.completionRate} /></div><dl><div><dt>Work updates</dt><dd>{metrics.contributions.total}</dd></div><div><dt>Last contribution</dt><dd>{formatDate(metrics.contributions.lastContributionAt, 'None')}</dd></div><div><dt>Member since</dt><dd>{formatDate(employee.createdAt)}</dd></div></dl></div></section>
      <section className="crm-panel contribution-mix"><header><div><span className="section-kicker">Time distribution</span><h2>Contribution mix</h2></div></header><div>{Object.entries(metrics.contributions.categories).length ? Object.entries(metrics.contributions.categories).sort((a,b) => b[1]-a[1]).map(([category,hours]) => <div key={category}><span>{category}</span><div><i style={{width:`${metrics.contributions.hours ? Math.max(6, hours / metrics.contributions.hours * 100) : 0}%`}} /></div><strong>{hours.toFixed(1)}h</strong></div>) : <p>No contribution hours recorded yet.</p>}</div></section>
    </div>
    <nav className="employee-tabs" aria-label="Employee record sections">{tabs.map(([value,label,count]) => <button className={tab === value ? 'active' : ''} onClick={() => setTab(value)} key={value}>{label}<span>{count}</span></button>)}</nav>

    {tab === 'tasks' && (tasks.length ? <div className="crm-table-card"><table className="crm-table employee-task-table"><thead><tr><th>Assignment</th><th>Project</th><th>Priority</th><th>Due date</th><th>Status</th><th>Completed</th></tr></thead><tbody>{tasks.map(task => <tr key={task._id}><td><div className="work-title"><span className="work-kind">{task.kind}</span><strong>{task.title}</strong><small>{task.description || 'No additional description'}</small></div></td><td>{task.project ? <Link to={`/projects/${task.project._id}`}><strong>{task.project.name}</strong><small>{task.project.code}</small></Link> : 'Project unavailable'}</td><td><StatusBadge value={task.priority} /></td><td><span className={`date-cell ${task.status !== 'done' && task.dueDate && new Date(task.dueDate) < new Date() ? 'overdue' : ''}`}><CalendarDays />{formatDate(task.dueDate, 'No deadline')}</span></td><td><StatusBadge value={task.status} /></td><td>{formatDate(task.completedAt, 'Not completed')}</td></tr>)}</tbody></table></div> : <EmptyState title="No assigned work" text="Assignments for this employee will appear here." />)}

    {tab === 'contributions' && (contributions.length ? <div className="employee-contribution-list">{contributions.map(update => <article className="employee-contribution-card" key={update._id}><header><div><span>{formatDate(update.workDate)}</span><h3>{update.summary}</h3></div><strong><Clock3 />{update.hours}h</strong></header><div className="employee-contribution-meta"><StatusBadge value={update.category} />{update.project && <Link to={`/projects/${update.project._id}`}>{update.project.name} · {update.project.code}</Link>}</div><p>{update.details}</p>{update.blockers && <aside><strong>Blockers or decisions needed</strong>{update.blockers}</aside>}</article>)}</div> : <EmptyState title="No contributions logged" text="Dated work updates from this employee will appear here." />)}

    {tab === 'projects' && (projects.length ? <div className="employee-project-grid">{projects.map(project => <Link to={`/projects/${project._id}`} key={project._id}><header><span>{project.code}</span><StatusBadge value={project.status} /></header><h3>{project.name}</h3><p>{project.description || project.client?.name || 'Internal GenerationsFix project'}</p><div><span>Progress <strong>{project.progress}%</strong></span><Progress value={project.progress} /></div><footer><span>{project.priority} priority</span><span>{formatDate(project.dueDate, 'No target date')}</span></footer></Link>)}</div> : <EmptyState title="No project participation" text="Projects created by or assigned to this employee will appear here." />)}

    {tab === 'activity' && (activity.length ? <div className="employee-activity-list">{activity.map(item => <article key={item._id}><span><Activity /></span><div><strong>{activityLabel(item.action)}</strong><p>{item.entityType || 'CRM record'}{item.metadata?.fields?.length ? ` · ${item.metadata.fields.join(', ')}` : ''}</p></div><time>{formatDate(item.createdAt)}<small>{new Date(item.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</small></time></article>)}</div> : <EmptyState title="No CRM activity" text="Important employee actions will appear here." />)}
  </div>;
}
