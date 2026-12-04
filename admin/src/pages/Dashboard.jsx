import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, Inbox, MailCheck, UserRoundCheck } from 'lucide-react';
import { api } from '../lib';

export default function Dashboard() {
  const [data, setData] = useState(null); const [error, setError] = useState('');
  useEffect(() => { api.get('/admin/analytics/dashboard').then(r => setData(r.data.data)).catch(e => { if (e.response?.status === 401) window.location.assign(`${import.meta.env.BASE_URL}login`); else setError(e.response?.data?.message || 'Dashboard data is unavailable.'); }); }, []);
  if (error) return <div className="admin-error">{error}</div>; if (!data) return <div className="admin-loading">Loading dashboard…</div>;
  const cards = [[Inbox, 'Total enquiries', data.totalEnquiries], [UserRoundCheck, 'New enquiries', data.newEnquiries], [BriefcaseBusiness, 'Active services', data.activeServices], [MailCheck, 'Subscribers', data.totalSubscribers]];
  return <><div className="admin-title"><div><span>Overview</span><h1>Good to see you.</h1><p>Here is what is happening across the growth pipeline.</p></div></div><div className="metric-grid">{cards.map(([Icon,label,value]) => <article key={label}><span><Icon /></span><small>{label}</small><strong>{value}</strong></article>)}</div><div className="admin-panels"><section><div className="panel-head"><h2>Recent enquiries</h2><Link to="/enquiries">View all</Link></div><div className="admin-table-wrap"><table><thead><tr><th>Reference</th><th>Contact</th><th>Service</th><th>Status</th></tr></thead><tbody>{data.recentEnquiries?.length ? data.recentEnquiries.map(x => <tr key={x._id}><td>{x.referenceId}</td><td><strong>{x.fullName}</strong><small>{x.businessName}</small></td><td>{x.service}</td><td><span className={`status ${x.status.toLowerCase().replace(' ', '-')}`}>{x.status}</span></td></tr>) : <tr><td colSpan="4">No enquiries yet.</td></tr>}</tbody></table></div></section><section className="pipeline"><h2>Pipeline</h2>{Object.entries(data.statusCounts || {}).map(([status,count]) => <div key={status}><span>{status}</span><strong>{count}</strong></div>)}</section></div></>;
}
