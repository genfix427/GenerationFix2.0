import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useOutletContext } from 'react-router-dom';
import { AlertTriangle, BriefcaseBusiness, CheckCircle2, Search, TimerReset, Users } from 'lucide-react';
import { Avatar, EmptyState, ErrorNotice, Progress, StatusBadge } from '../components/CrmUi';
import { api, formatDate } from '../lib';

export default function Employees() {
  const { isCeo } = useOutletContext();
  const [employees, setEmployees] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCeo) return;
    api.get('/admin/crm/employees').then(response => setEmployees(response.data.data || []))
      .catch(err => setError(err.response?.data?.message || 'Unable to load employee performance.'))
      .finally(() => setLoading(false));
  }, [isCeo]);

  const visible = useMemo(() => employees.filter(employee => {
    const matchesQuery = !query || `${employee.name} ${employee.email} ${employee.jobTitle}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === 'all' || (status === 'active' ? employee.active : status === 'inactive' ? !employee.active : employee.metrics.tasks.overdue > 0);
    return matchesQuery && matchesStatus;
  }), [employees, query, status]);

  if (!isCeo) return <Navigate to="/" replace />;
  if (loading) return <div className="admin-loading">Loading employee performance…</div>;

  const totals = employees.reduce((summary, employee) => {
    summary.tasks += employee.metrics.tasks.total;
    summary.done += employee.metrics.tasks.done;
    summary.hours += employee.metrics.contributions.hours;
    summary.overdue += employee.metrics.tasks.overdue;
    return summary;
  }, { tasks: 0, done: 0, hours: 0, overdue: 0 });
  const completion = totals.tasks ? Math.round(totals.done / totals.tasks * 100) : 0;

  return <div className="crm-page">
    <div className="crm-hero employee-page-hero"><div><span>People intelligence</span><h1>Employee performance</h1><p>Review workload, delivery, project participation, and dated contribution history for every employee admin.</p></div></div>
    <section className="employee-overview-metrics">
      <article><span><Users /></span><div><small>Employee admins</small><strong>{employees.length}</strong><p>{employees.filter(item => item.active).length} active accounts</p></div></article>
      <article><span><CheckCircle2 /></span><div><small>Task completion</small><strong>{completion}%</strong><p>{totals.done} of {totals.tasks} assignments</p></div></article>
      <article><span><TimerReset /></span><div><small>Logged contribution</small><strong>{totals.hours.toFixed(1)}h</strong><p>Across all employees</p></div></article>
      <article><span><AlertTriangle /></span><div><small>Needs attention</small><strong>{totals.overdue}</strong><p>Overdue assignments</p></div></article>
    </section>
    <ErrorNotice message={error} />
    <div className="crm-filterbar employee-filterbar">
      <label><Search /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search employees by name, email, or role" /></label>
      <div><select value={status} onChange={event => setStatus(event.target.value)} aria-label="Filter employees"><option value="all">All employees</option><option value="active">Active</option><option value="attention">Needs attention</option><option value="inactive">Inactive</option></select></div>
      <span>{visible.length} records</span>
    </div>
    {visible.length ? <div className="employee-performance-grid">{visible.map(employee => {
      const metrics = employee.metrics;
      return <Link to={`/employees/${employee._id}`} className={`employee-performance-card ${employee.active ? '' : 'inactive'}`} key={employee._id}>
        <header><Avatar user={employee} size="lg" /><div><h2>{employee.name}</h2><p>{employee.jobTitle || 'Employee admin'}</p><small>{employee.email}</small></div><StatusBadge value={employee.active ? 'active' : 'inactive'} /></header>
        <div className="employee-completion"><div><span>Task completion</span><strong>{metrics.tasks.completionRate}%</strong></div><Progress value={metrics.tasks.completionRate} /></div>
        <div className="employee-stat-grid"><div><small>Assignments</small><strong>{metrics.tasks.total}</strong><span>{metrics.tasks.inProgress} in progress</span></div><div><small>Projects</small><strong>{metrics.projects.total}</strong><span>{metrics.projects.active} active</span></div><div><small>Hours logged</small><strong>{metrics.contributions.hours.toFixed(1)}</strong><span>{metrics.contributions.total} updates</span></div><div className={metrics.tasks.overdue ? 'attention' : ''}><small>Overdue</small><strong>{metrics.tasks.overdue}</strong><span>{metrics.tasks.review} in review</span></div></div>
        <footer><span>Last contribution <strong>{formatDate(metrics.contributions.lastContributionAt, 'No work logged')}</strong></span><b>View employee profile</b></footer>
      </Link>;
    })}</div> : <EmptyState title="No employees found" text={employees.length ? 'Try another search or status filter.' : 'Create an employee admin account to begin tracking delivery.'} />}
  </div>;
}
