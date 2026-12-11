const typeSections = {
  task: '/tasks'
};

export function normalizeNotificationSection(value = '/') {
  let pathname = String(value || '/').trim();
  try { pathname = new URL(pathname, window.location.origin).pathname; } catch {}
  const firstSegment = pathname.split('?')[0].split('#')[0].split('/').filter(Boolean)[0];
  return firstSegment ? `/${firstSegment}` : '/';
}

export function sectionForNotification(notification = {}) {
  return normalizeNotificationSection(notification.section || typeSections[notification.type] || notification.link);
}

export function sectionForPath(pathname = '/') {
  return normalizeNotificationSection(pathname);
}

export function decrementSectionCount(counts, section, amount = 1) {
  const next = { ...counts };
  const remaining = Math.max(0, (next[section] || 0) - amount);
  if (remaining) next[section] = remaining;
  else delete next[section];
  return next;
}
