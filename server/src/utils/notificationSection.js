const typeSections = {
  task: '/tasks'
};

export function normalizeNotificationSection(value = '/') {
  let pathname = String(value || '/').trim();
  try { pathname = new URL(pathname, 'https://admin.generationsfix.com').pathname; } catch {}
  const firstSegment = pathname.split('?')[0].split('#')[0].split('/').filter(Boolean)[0];
  return firstSegment ? `/${firstSegment}` : '/';
}

export function notificationSection(notification = {}) {
  return typeSections[notification.type] || normalizeNotificationSection(notification.link);
}

export function notificationSectionCounts(notifications = []) {
  return notifications.reduce((counts, notification) => {
    const section = notificationSection(notification);
    counts[section] = (counts[section] || 0) + 1;
    return counts;
  }, {});
}
