import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Radio, Trash2 } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import { EmptyState } from '../components/CrmUi';
import { NotificationIcon,timeAgo } from '../components/NotificationPanel';

export default function Notifications(){const{notificationState}=useOutletContext();const{items,unread,status,markRead,markAll,remove}=notificationState;const[filter,setFilter]=useState('all');const visible=useMemo(()=>filter==='unread'?items.filter(item=>!item.readAt):items,[items,filter]);
  return <div className="crm-page"><div className="crm-hero compact"><div><span>Real-time activity center</span><h1>Notifications</h1><p>Assignments, project activity, website leads, and operational events in one live feed.</p></div>{unread>0&&<button className="admin-button secondary" onClick={markAll}><CheckCheck/>Mark all as read</button>}</div>
    <section className="notification-summary"><article><span><Bell/></span><div><small>Unread</small><strong>{unread}</strong></div></article><article><span><Radio/></span><div><small>Live connection</small><strong className={`connection-text ${status}`}>{status==='online'?'Connected':'Reconnecting'}</strong></div></article><article><span><CheckCheck/></span><div><small>Loaded history</small><strong>{items.length}</strong></div></article></section>
    <div className="notification-toolbar"><div><button className={filter==='all'?'active':''} onClick={()=>setFilter('all')}>All <span>{items.length}</span></button><button className={filter==='unread'?'active':''} onClick={()=>setFilter('unread')}>Unread <span>{unread}</span></button></div><p><span className={`live-indicator ${status}`}/>Updates arrive automatically</p></div>
    {visible.length?<div className="notification-center-list">{visible.map(item=><article className={item.readAt?'':'unread'} key={item._id}><Link to={item.link||'/'} onClick={()=>markRead(item)}><NotificationIcon type={item.type} severity={item.severity}/><div><header><strong>{item.title}</strong><time>{timeAgo(item.createdAt)}</time></header><p>{item.message}</p><footer><span>{item.type}</span>{item.actor?.name&&<small>From {item.actor.name}</small>}</footer></div>{!item.readAt&&<i/>}</Link><button onClick={()=>remove(item)} aria-label="Delete notification"><Trash2/></button></article>)}</div>:<EmptyState title={filter==='unread'?'No unread notifications':'No notifications yet'} text={filter==='unread'?'You are completely caught up.':'New CRM and website activity will appear here in real time.'}/>} 
  </div>;
}
