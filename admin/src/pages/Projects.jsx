import { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { BriefcaseBusiness, CalendarDays, Filter, Plus, Search, Users } from 'lucide-react';
import { Avatar, EmptyState, ErrorNotice, Modal, Progress, StatusBadge } from '../components/CrmUi';
import { api, formatDate } from '../lib';

const blank = {name:'',description:'',client:{name:'',email:'',phone:''},status:'planning',priority:'medium',startDate:'',dueDate:'',budget:0,progress:0,tags:'',members:[]};
const normalizeProject = project => ({
  ...project,
  members:Array.isArray(project?.members)?project.members:[],
  tasks:{total:Number(project?.tasks?.total||0),done:Number(project?.tasks?.done||0)},
  progress:Number(project?.progress||0)
});

function ProjectForm({ team, isCeo, close, created }) {
  const [form,setForm]=useState(blank);const [saving,setSaving]=useState(false);const [error,setError]=useState('');
  const set=(key,value)=>setForm(current=>({...current,[key]:value}));
  async function submit(event){event.preventDefault();setSaving(true);setError('');try{const payload={...form,tags:form.tags.split(',').map(x=>x.trim()).filter(Boolean),budget:Number(form.budget||0),progress:Number(form.progress||0)};const response=await api.post('/admin/crm/projects',payload);created(response.data.data);}catch(err){setError(err.response?.data?.message||'Unable to create project.');}finally{setSaving(false);}}
  return <Modal title="Create a new project" eyebrow="CRM portfolio" onClose={close} wide><form className="crm-form" onSubmit={submit}>
    <ErrorNotice message={error}/><div className="form-section"><h3>Project essentials</h3><div className="crm-field-grid"><label className="span-2">Project name<input required value={form.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Coastal Health website launch"/></label><label>Stage<select value={form.status} onChange={e=>set('status',e.target.value)}><option value="planning">Planning</option><option value="active">Active</option><option value="on-hold">On hold</option><option value="completed">Completed</option></select></label><label>Priority<select value={form.priority} onChange={e=>set('priority',e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></label><label className="span-2">Description<textarea rows="4" value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Define the goal, scope, and expected outcome."/></label></div></div>
    <div className="form-section"><h3>Client and schedule</h3><div className="crm-field-grid"><label>Client name<input value={form.client.name} onChange={e=>set('client',{...form.client,name:e.target.value})}/></label><label>Client email<input type="email" value={form.client.email} onChange={e=>set('client',{...form.client,email:e.target.value})}/></label><label>Start date<input type="date" value={form.startDate} onChange={e=>set('startDate',e.target.value)}/></label><label>Target date<input type="date" value={form.dueDate} onChange={e=>set('dueDate',e.target.value)}/></label><label>Budget (USD)<input type="number" min="0" value={form.budget} onChange={e=>set('budget',e.target.value)}/></label><label>Tags<input value={form.tags} onChange={e=>set('tags',e.target.value)} placeholder="web, seo, launch"/></label></div></div>
    {isCeo&&<div className="form-section"><h3>Project team</h3><div className="member-picker">{team.filter(member=>member.active).map(member=><label key={member._id}><input type="checkbox" checked={form.members.includes(member._id)} onChange={e=>set('members',e.target.checked?[...form.members,member._id]:form.members.filter(id=>id!==member._id))}/><Avatar user={member}/><span><strong>{member.name}</strong><small>{member.jobTitle}</small></span></label>)}</div></div>}
    <footer className="form-actions"><button type="button" className="admin-button secondary" onClick={close}>Cancel</button><button className="admin-button crm-primary" disabled={saving}>{saving?'Creating…':'Create project'}</button></footer>
  </form></Modal>;
}

export default function Projects(){
  const {isCeo}=useOutletContext();const[projects,setProjects]=useState([]);const[team,setTeam]=useState([]);const[loading,setLoading]=useState(true);const[showCreate,setShowCreate]=useState(false);const[search,setSearch]=useState('');const[status,setStatus]=useState('');
  async function load(){setLoading(true);try{const response=await api.get('/admin/crm/projects');setProjects((response.data.data||[]).map(normalizeProject));}finally{setLoading(false);}}
  useEffect(()=>{load();api.get('/admin/crm/team').then(r=>setTeam(r.data.data)).catch(()=>{});},[]);
  const visible=useMemo(()=>projects.filter(project=>(!status||project.status===status)&&(!search||`${project.name} ${project.code} ${project.client?.name}`.toLowerCase().includes(search.toLowerCase()))),[projects,search,status]);
  return <div className="crm-page"><div className="crm-hero compact"><div><span>Project portfolio</span><h1>Projects</h1><p>Plan the work, bring the right people together, and keep every delivery moving.</p></div><button className="admin-button crm-primary" onClick={()=>setShowCreate(true)}><Plus/>New project</button></div>
    <div className="crm-filterbar"><label><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search project, code, or client"/></label><div><Filter/><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All stages</option><option value="planning">Planning</option><option value="active">Active</option><option value="on-hold">On hold</option><option value="completed">Completed</option><option value="archived">Archived</option></select></div><span>{visible.length} projects</span></div>
    {loading?<div className="admin-loading">Loading projects…</div>:visible.length?<div className="project-grid">{visible.map(project=><Link className="project-card" to={`/projects/${project._id}`} key={project._id}>
      <header><div className="project-symbol"><BriefcaseBusiness/></div><div><span>{project.code}</span><h2>{project.name}</h2></div><StatusBadge value={project.status}/></header><p>{project.description||'No project description has been added yet.'}</p>
      <div className="project-meta"><span><CalendarDays/>{formatDate(project.dueDate,'No target date')}</span><span><Users/>{project.members?.length||0} members</span></div>
      <div className="project-progress"><div><span>Project progress</span><strong>{project.progress}%</strong></div><Progress value={project.progress}/></div>
      <footer><div className="avatar-stack">{project.members.slice(0,4).map(member=><Avatar key={member._id} user={member} size="sm"/>)}</div><span>{project.tasks.done}/{project.tasks.total} tasks done</span></footer>
    </Link>)}</div>:<EmptyState title="No projects found" text="Create the first project or adjust your filters." action={<button className="admin-button crm-primary" onClick={()=>setShowCreate(true)}><Plus/>Create project</button>}/>} 
    {showCreate&&<ProjectForm team={team} isCeo={isCeo} close={()=>setShowCreate(false)} created={project=>{setProjects(current=>[normalizeProject(project),...current]);setShowCreate(false);}}/>}
  </div>;
}
