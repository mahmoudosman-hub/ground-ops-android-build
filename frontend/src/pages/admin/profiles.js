/* d105: بوابة البروفايلات — صفحة للـ owner فقط (perm: view_profiles من السيرفر).
 * تعرض البروفايلات النشطة مع إحصائياتها، وتسمح بـ:
 *  - إنشاء بروفايل جديد فاضي (بالاسم + ملاحظات) — السيرفر يعمله عبر Profiles.create
 *    بنفس قواعد التفرد + نسخة إعدادات كاملة للبروفايل.
 *  - دخول البروفايل (بيخلي كل الشاشات التانية تعرض بياناته فقط عبر اعتراض api) / خروج منه.
 *  - إضافة حساب أدمن جديد جوه البروفايل (باسورد مؤقت يظهر مرة واحدة).
 *  - تفعيل/إيقاف بروفايل + ربط حساب أدمن موجود ببروفايل (bindAdminProfile).
 * كل الأفعال دي على السيرفر محصورة بالـ owner وبتتسجل في Audit باسمه. */
import { h } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { fmtDateTime } from '../../core/time.js';
import { badge, button, listPage, openModal, buildForm, opt, toast, toastError, confirmDialog, showSecret } from '../../components/ui.js';
import { clean } from './lookups.js';

export async function profilesPage(ctx) {
  const isOwner = ctx.user.role === 'owner';
  const api = ctx.api;
  const active = () => api.getActiveProfile();

  const lp = listPage({
    toolbar: h('span', { class: 'btn-row' },
      isOwner ? button(t('Add profile'), { kind: 'primary', id: 'btn-add-profile', on: { click: () => creator() } }) : null,
      isOwner ? button(t('Bind administrator to profile'), { id: 'btn-bind-admin', on: { click: () => binder() } }) : null,
      active() ? button(t('Exit profile'), { small: true, kind: 'danger', on: { click: () => api.setActiveProfile(null) } }) : null),
    columns: [
      { key: 'name', label: 'Profile', render: (r) => h('span', {}, h('strong', {}, r.name), r.profile_id === (active() || {}).id ? h('span', { class: 'badges' }, badge('ACTIVE', t('(you are inside)'))) : null) },
      { key: 'profile_id', label: 'ID' },
      { key: 'status', label: 'Status', render: (r) => badge(r.status) },
      { key: 'counts', label: 'Captains / Marts / Admins', render: (r) => { const c = r._counts || {}; return h('span', {}, String(c.employees != null ? c.employees : '—'), ' / ', String(c.branches != null ? c.branches : '—'), ' / ', String(c.admins != null ? c.admins : '—')); } },
      { key: 'created_at', label: 'Created', render: (r) => fmtDateTime(r.created_at) },
      {
        key: 'actions', label: 'Actions', render: (r) => (isOwner && r.status === 'ACTIVE' ? h('span', { class: 'btn-row' },
          button(t('Enter profile'), { small: true, kind: 'primary', on: { click: () => enter(r) } }),
          button(t('Add administrator here'), { small: true, on: { click: () => addAdmin(r) } }),
          button(t('Deactivate'), { small: true, kind: 'danger', on: { click: () => toggle(r, 'INACTIVE') } })) : null)
      },
      { key: 'actions2', label: ' ', render: (r) => (isOwner && r.status !== 'ACTIVE' ? h('span', { class: 'btn-row' }, button(t('Reactivate'), { small: true, on: { click: () => toggle(r, 'ACTIVE') } })) : null) }
    ],
    async load() {
      const res = await api.call('listProfiles', {});
      const counts = res.counts || {};
      const items = (res.profiles || []).map((p) => ({ ...p, _counts: counts[p.profile_id] || {} }));
      const inside = active();
      const before = inside
        ? h('p', { class: 'hint', id: 'profile-banner' }, t('You are inside profile {p}. All screens show only its data — use «Exit profile» to see everything again.', { p: inside.name || inside.id }))
        : h('p', { class: 'hint', id: 'profile-banner' }, t('{n} profile(s). Enter a profile to make every screen show only its data; without entering you see all profiles (read-only overview).', { n: items.length }));
      return { items, before };
    }
  });

  function enter(r) {
    api.setActiveProfile({ id: r.profile_id, name: r.name });
    toast(t('You are now inside profile {p}.', { p: r.name }), 'ok');
  }

  function creator() {
    const m = openModal({ title: t('Add profile'), body: null });
    const f = buildForm([
      { name: 'name', label: 'Profile name', required: true, hint: t('Unique across the whole system. The new profile starts empty: its admin adds their own marts, captains and settings.') },
      { name: 'notes', label: 'Notes', type: 'textarea', hint: t('Optional') }
    ], {}, { cancel: () => m.close(), onSubmit: async (v) => {
      const r = await api.call('createProfile', clean(v));
      m.close(); toast(t('Profile created'), 'ok'); lp.reload();
      if (r.profile) toast(r.profile.profile_id, 'info', 8000);
    } });
    m.setBody(f.el);
  }

  function addAdmin(r) {
    const m = openModal({ title: t('Add administrator to {p}', { p: r.name }), body: null });
    const f = buildForm([
      { name: 'username', label: 'Username', required: true, hint: 'a-z 0-9 . _ -' },
      { name: 'display_name', label: 'Display name', required: true },
      { name: 'password', label: 'Initial password (optional)', type: 'password', autocomplete: 'new-password', hint: t('Leave empty to generate a temporary password.') }
    ], {}, { cancel: () => m.close(), onSubmit: async (v) => {
      const payload = { ...clean(v), profile_id: r.profile_id };
      const res = await api.call('createAdmin', payload);
      m.close();
      if (res.temp_password) showSecret({ title: t('Administrator created'), label: t('Temporary password for {u}:', { u: res.admin.username }), secret: res.temp_password });
      else toast(t('Administrator created'), 'ok');
      lp.reload();
    } });
    m.setBody(f.el);
  }

  async function binder() {
    let admins = [], profiles = [];
    try {
      const a = await api.call('getAdmins', {});
      admins = (a.admins || []).filter((x) => x.role !== 'owner');
      const pr = await api.call('listProfiles', {});
      profiles = pr.profiles || [];
    } catch (e) { toastError(e); return; }
    const m = openModal({ title: t('Bind administrator to profile'), body: null });
    const f = buildForm([
      { name: 'user_id', label: 'Administrator', type: 'select', options: admins.map((a2) => opt(a2.user_id, a2.username + ' (' + (a2.profile_id || t('no profile')) + ')')), required: true },
      { name: 'target_profile_id', label: 'Profile', type: 'select', options: profiles.map((p) => opt(p.profile_id, p.name + (p.status === 'ACTIVE' ? '' : ' (' + t('inactive') + ')'))), required: true, hint: t('The administrator will only see this profile data. Use it to fix a wrong initial binding.') }
    ], {}, { cancel: () => m.close(), onSubmit: async (v) => {
      await api.call('bindAdminProfile', clean(v));
      m.close(); toast(t('Administrator bound to profile'), 'ok'); lp.reload();
    } });
    m.setBody(f.el);
  }

  const toggle = (r, status) => confirmDialog(
    status === 'INACTIVE' ? t('Deactivate profile {p}? Its administrator will be locked out immediately.', { p: r.name }) : t('Reactivate profile {p}?', { p: r.name }),
    { danger: status === 'INACTIVE' }
  ).then((ok) => { if (ok) api.call('updateProfile', { profile_id: r.profile_id, status }).then(() => { toast(t('Profile status changed'), 'ok'); lp.reload(); }).catch(toastError); });

  return { el: h('div', {}, h('h1', {}, t('Profiles')), lp.el) };
}
