/** In-app notification bell. Free-stack limit: there is no phone push when the app is closed; notifications appear while the app is open (polled). */
/** d48: "Mark all as read" هو الزر الأساسي وبيشتغل دايماً + رسالة تأكيد + تظليل فوري + بالضغط على أي إشعار يتقرا لوحده. */
import { h, mount } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { fmtDateTime } from '../core/time.js';
import { openModal, button, toast, toastError, emptyState } from './ui.js';

export function createNotificationBell({ api, intervalMs = 60000 }) {
  let items = [], unread = null, timer = null, destroyed = false, refreshing = null;
  const count = h('span', { class: 'bell-count', id: 'bell-count', hidden: true }), btn = h('button', { type: 'button', class: 'icon-btn bell', id: 'btn-bell', 'aria-label': t('Notifications'), on: { click: open } }, h('span', { 'aria-hidden': 'true' }, '🔔'), count);
  function paint() { count.hidden = !unread; count.textContent = unread > 99 ? '99+' : String(unread || ''); btn.setAttribute('aria-label', unread ? t('Notifications ({n} unread)', { n: unread }) : t('Notifications')); }
  function refresh() {
    // d115: single-flight — Poll الجرس وفتح القايمة ميتزامنوش على نداءين
    if (destroyed) return Promise.resolve();
    if (refreshing) return refreshing;
    refreshing = (async () => {
      try {
        const r = await api.call('getNotifications', { page_size: 30 });
        const fresh = r.items.filter((n) => !n.read && !items.some((o) => o.notification_id === n.notification_id));
        if (unread !== null) fresh.slice(0, 2).forEach((n) => toast(`${n.title}: ${n.body}`, 'warn', 9000)); // announce what arrived since the last poll (not the backlog at start-up)
        items = r.items; unread = r.unread_count; paint();
      } catch (e) { /* offline or signed out: keep the last known state */ }
      finally { refreshing = null; }
    })();
    return refreshing;
  }
  function open() {
    // d115: القايمة بتفتح فورًا بآخر بيانات، والتحديث يمشي في الخلفية
    // ويعيد رسم القايمة لو وصل جديد — من غير ما الفتح يستنى السيرفر.
    const before = items;
    refresh().then(() => { if (items !== before && document.getElementById('notif-list')) m.setBody(list()); });
    const list = () => (items.length ? h('ul', { class: 'notif-list', id: 'notif-list' }, items.map((n) => h('li', {
      class: n.read ? 'read' : 'unread',
      title: n.read ? '' : t('Tap to mark as read'),
      on: n.read ? {} : { click: () => markOne(n) }
    }, h('strong', {}, (n.read ? '' : '● ') + n.title), h('p', {}, n.body), h('small', {}, fmtDateTime(n.created_at))))) : emptyState(t('No notifications.')));
    async function markAll() {
      const b = document.getElementById('btn-mark-read');
      if (b) b.disabled = true;
      // d115: متفائل — الشاشة تتحدث فورًا ونداء السيرفر يمشي وراها بهدوء
      // (delivery36 بيعيد المحاولة من غير بانر). لو فشل نهائيًا، الـ Poll
      // الجاي بيصلّح الحالة من السيرفر.
      const prevItems = items, prevUnread = unread;
      items = items.map((n) => Object.assign({}, n, { read: true }));
      unread = 0; paint();
      m.setBody(list());
      try {
        await api.call('markNotificationsRead', { all: true });
        toast(t('All notifications marked as read'), 'ok');
      } catch (e) {
        if (e && e.code === 'SERVER_BUSY') { setTimeout(refresh, 30000); }
        else { items = prevItems; unread = prevUnread; paint(); m.setBody(list()); toastError(e); }
      }
      finally { if (b) b.disabled = false; }
    }
    async function markOne(n) {
      if (n.read) return;
      n.read = true;
      unread = Math.max(0, (unread || 1) - 1); paint();
      m.setBody(list());
      try {
        await api.call('markNotificationsRead', { notification_ids: [n.notification_id] });
      } catch (e) {
        if (e && e.code === 'SERVER_BUSY') { setTimeout(refresh, 30000); }
        else { n.read = false; unread = (unread || 0) + 1; paint(); m.setBody(list()); toastError(e); }
      }
    }
    const m = openModal({ title: t('Notifications'), body: list(), actions: [
      button(t('Mark all as read'), { id: 'btn-mark-read', kind: 'primary', on: { click: markAll } }),
      button(t('Close'), { on: { click: () => m.close() } })] });
  }
  timer = setInterval(() => { if (!globalThis.document || globalThis.document.visibilityState !== 'hidden') refresh(); }, intervalMs);
  refresh(); paint();
  return { el: btn, refresh, destroy() { destroyed = true; clearInterval(timer); }, state: () => ({ unread, items }) };
}
