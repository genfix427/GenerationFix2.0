import { AlertCircle, Inbox, X } from 'lucide-react';
import { initials } from '../lib';

export function Avatar({ user, size = 'md' }) {
  return <span className={`crm-avatar ${size}`} style={{ '--avatar': user?.avatarColor || '#0d7185' }}>{initials(user?.name)}</span>;
}

export function StatusBadge({ value }) {
  return <span className={`crm-badge badge-${value || 'default'}`}>{String(value || 'unknown').replaceAll('-', ' ')}</span>;
}

export function Modal({ title, eyebrow, onClose, children, wide = false }) {
  return <div className="crm-modal-layer" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <section className={`crm-modal ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
      <header><div>{eyebrow && <span>{eyebrow}</span>}<h2>{title}</h2></div><button type="button" onClick={onClose} aria-label="Close"><X /></button></header>
      {children}
    </section>
  </div>;
}

export function EmptyState({ title, text, action }) {
  return <div className="crm-empty"><span><Inbox /></span><h3>{title}</h3><p>{text}</p>{action}</div>;
}

export function ErrorNotice({ message }) {
  if (!message) return null;
  return <div className="crm-alert"><AlertCircle />{message}</div>;
}

export function Progress({ value = 0 }) {
  return <div className="crm-progress"><span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}
