import { Bell, BriefcaseBusiness, CheckCheck, ClipboardCheck, Inbox, Mail, MessageSquareText, Users, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const icons={project:BriefcaseBusiness,task:ClipboardCheck,contribution:CheckCheck,enquiry:Inbox,contact:MessageSquareText,newsletter:Mail,team:Users,system:Bell};
export const timeAgo=value=>{const seconds=Math.max(1,Math.floor((Date.now()-new Date(value).getTime())/1000));if(seconds<60)return'Just now';const minutes=Math.floor(seconds/60);if(minutes<60)return`${minutes}m ago`;const hours=Math.floor(minutes/60);if(hours<24)return`${hours}h ago`;const days=Math.floor(hours/24);return days<7?`${days}d ago`:new Date(value).toLocaleDateString();};

export function NotificationIcon({type,severity}){const Icon=icons[type]||Bell;return <span className={`notification-icon ${severity||'info'}`}><Icon/></span>;}

export default function NotificationPanel({open,items,unread,status,onClose,onRead,onReadAll}){
  if(!open)return null;
  return <><button className="notification-scrim" onClick={onClose} aria-label="Close notifications"/><section className="notification-panel" aria-label="Notifications">
    <header><div><span className={`live-indicator ${status}`}/><div><h2>Notifications</h2><p>{unread?`${unread} unread`:'You are all caught up'}</p></div></div><button onClick={onClose} aria-label="Close"><X/></button></header>
    {unread>0&&<button className="mark-all-button" onClick={onReadAll}><CheckCheck/>Mark all as read</button>}
    <div className="notification-panel-list">{items.length?items.slice(0,8).map(item=><Link className={item.readAt?'':'unread'} to={item.link||'/'} key={item._id} onClick={()=>{onRead(item);onClose();}}><NotificationIcon type={item.type} severity={item.severity}/><div><strong>{item.title}</strong><p>{item.message}</p><time>{timeAgo(item.createdAt)}</time></div>{!item.readAt&&<i/>}</Link>):<div className="notification-empty"><Bell/><strong>No notifications yet</strong><p>New assignments and activity will appear here instantly.</p></div>}</div>
    <footer><Link to="/notifications" onClick={onClose}>Open notification center</Link></footer>
  </section></>;
}

export function NotificationToast({item,onClose,onOpen}){
  if(!item)return null;
  return <div className="notification-toast"><NotificationIcon type={item.type} severity={item.severity}/><button onClick={onOpen}><span>New notification</span><strong>{item.title}</strong><p>{item.message}</p></button><button className="toast-close" onClick={onClose} aria-label="Dismiss"><X/></button></div>;
}
