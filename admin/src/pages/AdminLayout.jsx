import { useCallback,useEffect,useMemo,useState } from 'react';
import { NavLink,Outlet,useLocation,useNavigate } from 'react-router-dom';
import { Activity,Bell,BookOpenText,BriefcaseBusiness,CheckSquare2,Gauge,Globe2,Inbox,LayoutDashboard,LogOut,Mail,Menu,MessageSquareText,Moon,ShieldCheck,Sun,Users,X } from 'lucide-react';
import Logo from '../components/Logo';
import { Avatar } from '../components/CrmUi';
import NotificationPanel,{ NotificationToast } from '../components/NotificationPanel';
import { api,isCeo } from '../lib';
import { decrementSectionCount,sectionForNotification,sectionForPath } from '../notification-sections';

const crmLinks=[[Gauge,'Overview','/'],[BriefcaseBusiness,'Projects','/projects'],[CheckSquare2,'Tasks & todos','/tasks']];
const businessLinks=[[LayoutDashboard,'Website overview','/website'],[Inbox,'Enquiries','/enquiries'],[MessageSquareText,'Contact inbox','/contacts'],[Mail,'Newsletter','/newsletter'],[Globe2,'Services','/services'],[BookOpenText,'Blog & insights','/blog']];

function NavGroup({label,links,close}){return <div className="nav-group"><span>{label}</span>{links.map(([Icon,text,route,count])=><NavLink key={route} end={route==='/'} to={route} onClick={close}><Icon/>{text}{count>0&&<b className="nav-count">{count>99?'99+':count}</b>}</NavLink>)}</div>;}

export default function AdminLayout(){
  const[open,setOpen]=useState(false);const[dark,setDark]=useState(localStorage.getItem('admin-theme')==='dark');const[user,setUser]=useState(null);const[authError,setAuthError]=useState(false);
  const[notifications,setNotifications]=useState([]);const[unread,setUnread]=useState(0);const[unreadCounts,setUnreadCounts]=useState({});const[notificationOpen,setNotificationOpen]=useState(false);const[liveStatus,setLiveStatus]=useState('connecting');const[toast,setToast]=useState(null);
  const navigate=useNavigate();const location=useLocation();const publicUrl=import.meta.env.VITE_SITE_URL||(import.meta.env.DEV?'http://localhost:5173/':'/');const executive=isCeo(user);const notificationBase=useMemo(()=>`${String(api.defaults.baseURL||'/api/v1').replace(/\/$/,'')}/admin/notifications`,[]);

  const refreshNotifications=useCallback(async()=>{const response=await api.get('/admin/notifications',{params:{limit:50}});setNotifications(response.data.data.items||[]);setUnread(response.data.data.unread||0);setUnreadCounts(response.data.data.counts||{});},[]);
  const markRead=useCallback(async item=>{if(!item||item.readAt)return;const readAt=new Date().toISOString();const section=sectionForNotification(item);setNotifications(current=>current.map(value=>value._id===item._id?{...value,readAt}:value));setUnread(value=>Math.max(0,value-1));setUnreadCounts(current=>decrementSectionCount(current,section));await api.patch(`/admin/notifications/${item._id}/read`).then(response=>{setUnread(response.data.data?.unread??0);setUnreadCounts(response.data.data?.counts||{});}).catch(()=>refreshNotifications());},[refreshNotifications]);
  const markAll=useCallback(async()=>{const readAt=new Date().toISOString();setNotifications(current=>current.map(item=>({...item,readAt:item.readAt||readAt})));setUnread(0);setUnreadCounts({});await api.patch('/admin/notifications/read-all').catch(()=>refreshNotifications());},[refreshNotifications]);
  const markSectionRead=useCallback(async(section,count)=>{if(!section||!count)return;const readAt=new Date().toISOString();setNotifications(current=>current.map(item=>!item.readAt&&sectionForNotification(item)===section?{...item,readAt}:item));setUnread(value=>Math.max(0,value-count));setUnreadCounts(current=>{const next={...current};delete next[section];return next;});await api.patch('/admin/notifications/read-section',{section}).then(response=>{setUnread(response.data.data?.unread??0);setUnreadCounts(response.data.data?.counts||{});}).catch(()=>refreshNotifications());},[refreshNotifications]);
  const removeNotification=useCallback(async item=>{setNotifications(current=>current.filter(value=>value._id!==item._id));if(!item.readAt){setUnread(value=>Math.max(0,value-1));setUnreadCounts(current=>decrementSectionCount(current,sectionForNotification(item)));}await api.delete(`/admin/notifications/${item._id}`).then(response=>{setUnread(response.data.data?.unread??0);setUnreadCounts(response.data.data?.counts||{});}).catch(()=>refreshNotifications());},[refreshNotifications]);
  const notificationState=useMemo(()=>({items:notifications,unread,counts:unreadCounts,status:liveStatus,refresh:refreshNotifications,markRead,markAll,markSectionRead,remove:removeNotification}),[notifications,unread,unreadCounts,liveStatus,refreshNotifications,markRead,markAll,markSectionRead,removeNotification]);
  const context=useMemo(()=>({user,isCeo:executive,notificationState}),[user,executive,notificationState]);

  useEffect(()=>{let active=true;api.get('/auth/me').then(response=>{const authenticatedUser=response.data?.data;if(!authenticatedUser?.id&&!authenticatedUser?._id)throw new Error('Invalid authentication response.');if(active)setUser(authenticatedUser);}).catch(()=>{if(active)setAuthError(true);});return()=>{active=false;};},[]);
  useEffect(()=>{document.body.classList.toggle('admin-dark',dark);localStorage.setItem('admin-theme',dark?'dark':'light');return()=>document.body.classList.remove('admin-dark');},[dark]);
  useEffect(()=>{setOpen(false);setNotificationOpen(false);},[location.pathname]);
  const activeSection=sectionForPath(location.pathname);const activeSectionUnread=unreadCounts[activeSection]||0;
  useEffect(()=>{if(user&&activeSectionUnread>0)markSectionRead(activeSection,activeSectionUnread);},[user,activeSection,activeSectionUnread,markSectionRead]);
  useEffect(()=>{if(authError)navigate('/login',{replace:true});},[authError,navigate]);
  useEffect(()=>{
    if(!user)return;refreshNotifications().catch(()=>{});
    const stream=new EventSource(`${notificationBase}/stream`,{withCredentials:true});
    stream.onopen=()=>setLiveStatus('online');stream.onerror=()=>setLiveStatus('reconnecting');
    stream.addEventListener('count',event=>{const data=JSON.parse(event.data);setUnread(data.unread||0);setUnreadCounts(data.counts||{});});
    stream.addEventListener('notification',event=>{const item=JSON.parse(event.data);const section=sectionForNotification(item);setNotifications(current=>current.some(value=>value._id===item._id)?current:[item,...current].slice(0,50));setUnread(value=>value+1);setUnreadCounts(current=>({...current,[section]:(current[section]||0)+1}));setToast(item);window.setTimeout(()=>setToast(current=>current?._id===item._id?null:current),6500);});
    stream.addEventListener('read',event=>{const data=JSON.parse(event.data);setNotifications(current=>current.map(item=>item._id===data.id?{...item,readAt:data.readAt}:item));setUnread(data.unread||0);setUnreadCounts(data.counts||{});});
    stream.addEventListener('read-section',event=>{const data=JSON.parse(event.data);const ids=new Set((data.ids||[]).map(String));setNotifications(current=>current.map(item=>ids.has(String(item._id))?{...item,readAt:data.readAt}:item));setUnread(data.unread||0);setUnreadCounts(data.counts||{});});
    stream.addEventListener('read-all',()=>{const readAt=new Date().toISOString();setNotifications(current=>current.map(item=>({...item,readAt:item.readAt||readAt})));setUnread(0);setUnreadCounts({});});
    stream.addEventListener('deleted',event=>{const data=JSON.parse(event.data);setNotifications(current=>current.filter(item=>item._id!==data.id));setUnread(data.unread||0);setUnreadCounts(data.counts||{});});
    return()=>stream.close();
  },[user,notificationBase,refreshNotifications]);

  async function logout(){await api.post('/auth/logout').catch(()=>{});navigate('/login');}
  if(!user)return <div className="admin-boot"><span className="boot-pulse"/>Preparing your workspace…</div>;
  const withCounts=links=>links.map(([Icon,text,route])=>[Icon,text,route,unreadCounts[route]||0]);
  const workspaceLinks=[...withCounts(crmLinks),[Bell,'Notifications','/notifications',unread]];
  const growthLinks=withCounts(businessLinks);const administrationLinks=withCounts([[Users,'Employee performance','/employees'],[ShieldCheck,'User management','/users'],[Activity,'Activity log','/activity']]);

  return <div className="admin-shell crm-shell">{open&&<button className="nav-scrim" onClick={()=>setOpen(false)} aria-label="Close navigation"/>}<aside className={`primary-sidebar ${open?'open':''}`}><div className="admin-logo"><Logo light/><button onClick={()=>setOpen(false)} aria-label="Close navigation"><X/></button></div><div className="workspace-label"><span>CRM workspace</span><strong>{executive?'Executive access':'Employee access'}</strong></div><nav><NavGroup label="Workspace" links={workspaceLinks} close={()=>setOpen(false)}/>{executive&&<NavGroup label="Website & growth" links={growthLinks} close={()=>setOpen(false)}/>} {executive&&<NavGroup label="Administration" links={administrationLinks} close={()=>setOpen(false)}/>}</nav><a className="view-site" href={publicUrl}><Globe2/>View public website</a><button className="admin-logout" onClick={logout}><LogOut/>Sign out</button></aside>
    <div className="admin-main"><header><button className="admin-menu" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu/></button><div className="header-identity"><small>GenerationsFix CRM</small><strong>{executive?'Executive command center':'My work center'}</strong></div><div className="admin-head-actions"><button onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun/>:<Moon/>}</button><button className="notification-trigger" onClick={()=>setNotificationOpen(value=>!value)} aria-label={`${unread} unread notifications`} aria-expanded={notificationOpen}><Bell/>{unread>0&&<span>{unread>99?'99+':unread}</span>}</button><div className="current-user"><Avatar user={user}/><span><strong>{user.name}</strong><small>{executive?'CEO admin':user.jobTitle||'Employee admin'}</small></span></div></div></header>
      <NotificationPanel open={notificationOpen} items={notifications} unread={unread} status={liveStatus} onClose={()=>setNotificationOpen(false)} onRead={markRead} onReadAll={markAll}/><NotificationToast item={toast} onClose={()=>setToast(null)} onOpen={()=>{setToast(null);setNotificationOpen(true);}}/><main><Outlet context={context}/></main>
    </div>
  </div>;
}
