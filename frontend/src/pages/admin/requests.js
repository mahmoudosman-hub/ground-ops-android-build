/** Admin: captain requests (swaps, leave, sick leave with proof files, early leave). The admin's approval is what changes the schedule. */
import { h, mount } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { fmtDateTime } from '../../core/time.js';
import { badge, button, buildForm, listPage, opt, openModal, spinner, toast, toastError, errorBox, emptyState } from '../../components/ui.js';
import { errorMessage } from '../../core/errors.js';
import { clean } from './lookups.js';
import { requestTypeLabel } from '../employee/requests.js';

// d106: افتراضي الفلتر بقى '' (الكل) بدل PENDING_ADMIN — طلبات PENDING_PARTNER (مستنية الكابتن التاني يوافق) كانت بتتخافى عن الأدمن مع الفلتر الافتراضي القديم
const STATUS = [['', 'All'], ['PENDING_ADMIN', 'Waiting for the admin'], ['PENDING_PARTNER', 'Waiting for the other captain'], ['APPROVED', 'Approved'], ['REJECTED', 'Rejected'], ['REJECTED_BY_PARTNER', 'Declined by the other captain'], ['CANCELLED', 'Cancelled'], ['EXPIRED', 'Expired'], ['DRAFT', 'Draft']];
const TYPES = [['', 'All types'], ['SHIFT_SWAP', 'Shift swap'], ['OFF_SWAP', 'Days-off swap'], ['LEAVE', 'Leave'], ['EARLY_LEAVE', 'Early leave'], ['LATE_PERMISSION', 'Late permission']]; // d95: LATE_PERMISSION كان ناقص من الفلتر (النوع جه مع ميزة إذن التأخير S25/delivery18 والسيرفر بيقبله أصلاً في getRequests)

export async function showProof(ctx, file) {
  const m = openModal({ title: file.name || t('Proof file'), body: spinner(), wide: true });
  try {
    const r = await ctx.api.call('getRequestFile', { file_id: file.file_id }), url = `data:${r.mime};base64,${r.data_base64}`;
    m.setBody(r.mime === 'application/pdf' ? h('p', {}, h('a', { href: url, download: r.name || 'proof.pdf', id: 'proof-download' }, t('Download the PDF')), ' ', h('small', { class: 'hint' }, t('(opening is recorded in the audit log)'))) : h('div', { class: 'proof-view' }, h('img', { src: url, alt: t('Proof file'), id: 'proof-image' })));
  } catch (e) { m.setBody(errorBox(e)); }
}

export function openReview(ctx, id, onDone) {
  const canFiles = ctx.user.permissions.includes('view_request_files'), canDecide = ctx.user.permissions.includes('manage_requests');
  const m = openModal({ title: t('Request'), body: spinner(), wide: true });
  (async () => {
    try {
      const { request: r } = await ctx.api.call('getRequest', { request_id: id }); const picked = {};
      const dates = r.type === 'LEAVE' ? r.dates : null; (dates || []).forEach((d) => { picked[d] = true; });
      const dateBox = dates ? h('fieldset', { class: 'field', id: 'approve-dates' }, h('legend', {}, t('Days to approve')), dates.map((d) => { const day = (r.schedule || []).find((x) => x.date === d), cb = h('input', { type: 'checkbox', checked: true, value: d, on: { change: (e) => { picked[d] = e.target.checked; } } });
        return h('label', { class: 'inline' }, cb, ' ', d, day && day.assignment ? ` (${day.assignment.start_time}-${day.assignment.end_time})` : day && day.leave ? ` (${day.leave.leave_type})` : ` (${t('day off')})`, ' '); })) : null;
      const note = h('textarea', { id: 'decision-note', rows: 2, maxlength: 300, placeholder: t('Note for the captain (optional)') });
      const act = async (decision) => {
        const body = { request_id: r.request_id, decision, note: note.value.trim() || undefined };
        if (decision === 'APPROVE' && dates) { const sel = dates.filter((d) => picked[d]); if (!sel.length) return toastError(new Error(t('Select at least one day.'))); if (sel.length !== dates.length) body.approved_dates = sel; }
        try { const res = await ctx.api.call('decideRequest', body); m.close(); toast(decision === 'APPROVE' ? (res.result || t('Approved')) : t('Request rejected'), 'ok', 8000); onDone(); } catch (e) { toastError(e); }
      };
      const open = r.status === 'PENDING_ADMIN', canReject = r.status === 'PENDING_PARTNER' || open;
      m.setBody(h('div', { id: 'review-body' }, h('h3', {}, requestTypeLabel(r), ' ', badge(r.status)), h('p', { id: 'review-summary' }, r.summary), r.note ? h('p', {}, t('Captain note: {n}', { n: r.note })) : null, r.partner_note ? h('p', { class: 'hint' }, t('Colleague note: {n}', { n: r.partner_note })) : null,
        r.check ? h('div', { class: `alert ${r.check.ok ? 'alert-ok' : 'alert-warn'}`, id: 'review-check' }, r.check.ok ? t('All rules are still satisfied.') : r.check.message) : null,
        r.balance ? h('p', { class: 'hint', id: 'review-balance' }, t('Balance {y}: {e} per year, used {u}, other pending {p}, left {r}.', { y: r.balance.year, e: r.balance.entitlement, u: r.balance.used, p: r.balance.pending, r: r.balance.remaining })) : null,
        r.leave_type === 'SICK' ? h('div', { id: 'review-files' }, h('h4', {}, t('Proof files ({n})', { n: r.files.length })), canFiles ? h('span', { class: 'btn-row' }, r.files.map((f, i) => button(`${t('View')} ${i + 1} · ${f.name}`, { small: true, class: 'view-proof', on: { click: () => showProof(ctx, f) } }))) : h('p', { class: 'hint' }, t('You do not have permission to open the files.'))) : null,
        r.status === 'APPROVED' ? h('p', { class: 'hint' }, r.result) : null, r.admin_note ? h('p', { class: 'hint' }, t('Admin note: {n}', { n: r.admin_note })) : null,
        canDecide && canReject ? h('div', {}, open ? dateBox : null, note, h('div', { class: 'form-actions' }, button(t('Close'), { on: { click: () => m.close() } }), button(t('Reject'), { id: 'btn-reject', on: { click: () => act('REJECT') } }),
          open ? button(t('Approve'), { kind: 'primary', id: 'btn-approve', on: { click: () => act('APPROVE') } }) : h('span', { class: 'hint' }, t('Approval is possible after the other captain agrees.')))) : h('div', { class: 'form-actions' }, button(t('Close'), { on: { click: () => m.close() } }))));
    } catch (e) { m.setBody(errorBox(e)); }
  })();
  return m;
}

/* ── S46/d104: إنشاء أي طلب لأي كابتن من طرف الأدمن + اعتماد فوري ──
   السيرفر (adminCreateRequest — باتش S46 بـ GAS v153) هو اللي بيحكم القواعد كلها؛
   هنا بنجمع المدخلات وبنبعت، ورسائل الأخطاء بتيجي من السيرفر زي ما هي. */
const NEWREQ_TYPES = [['LEAVE', 'Leave'], ['SHIFT_SWAP', 'Shift swap'], ['OFF_SWAP', 'Days-off swap'], ['EARLY_LEAVE', 'Early leave'], ['LATE_PERMISSION', 'Late permission']];
const NEWREQ_LEAVES = [['ANNUAL', 'Annual leave'], ['CASUAL', 'Casual leave (deducted from annual)'], ['SICK', 'Sick leave'], ['OTHER', 'Other leave']];

export function openNewRequestModal(ctx, onDone) {
  if (!ctx.user.permissions.includes('manage_requests')) return toastError(new Error(t('You do not have permission to do this.')));
  const m = openModal({ title: t('New request for a captain'), body: spinner(), wide: true });
  (async () => {
    let caps = null;
    try { const r = await ctx.api.call('getEmployees', { status: 'ACTIVE', page_size: 300 }); caps = r.items; } catch (e) { caps = null; }
    const capList = caps || [];
    const datalist = capList.length ? h('datalist', { id: 'newreq-caps' }, capList.map((c) => h('option', { value: c.employee_id }, c.employee_name))) : null;
    const err = h('div', { class: 'form-error', id: 'newreq-error', hidden: true });
    const showErr = (msg) => { err.hidden = false; err.textContent = msg; };

    const empIn = h('input', { id: 'newreq-emp', list: 'newreq-caps', autocomplete: 'off', placeholder: capList.length ? t('Start typing to pick a captain') : t('Captain ID') });
    const typeSel = h('select', { id: 'newreq-type' }, NEWREQ_TYPES.map((o) => h('option', { value: o[0] }, t(o[1]))));
    const leaveSel = h('select', { id: 'newreq-leave' }, NEWREQ_LEAVES.map((o) => h('option', { value: o[0] }, t(o[1]))));
    const fromIn = h('input', { type: 'date', id: 'newreq-from' });
    const toIn = h('input', { type: 'date', id: 'newreq-to' });
    const dateBIn = h('input', { type: 'date', id: 'newreq-dateb' });
    const timeIn = h('input', { type: 'time', id: 'newreq-time' });
    const partnerIn = h('input', { id: 'newreq-partner', list: 'newreq-caps', autocomplete: 'off', placeholder: capList.length ? t('Start typing to pick a captain') : t('Captain ID') });
    const noteIn = h('textarea', { id: 'newreq-note', rows: 2, maxlength: 300, placeholder: t('Note (optional)') });
    const approveCb = h('input', { type: 'checkbox', id: 'newreq-approve', checked: true });

    const fld = (id, label, input, hint, req) => h('div', { class: 'field', id: `wrap-${id}` }, h('label', { for: id }, t(label), req ? h('span', { class: 'req', 'aria-hidden': 'true' }, ' *') : null), input, hint ? h('small', {}, t(hint)) : null);
    const body = h('div', { id: 'newreq-form' }, datalist,
      fld('newreq-emp', 'Captain (ID)', empIn, capList.length ? null : 'Captains list failed to load - type the captain ID exactly.', true),
      fld('newreq-type', 'Request type', typeSel, null, true),
      fld('newreq-leave', 'Leave type', leaveSel, null, true),
      fld('newreq-from', 'From', fromIn, null, true),
      fld('newreq-to', 'To', toIn, null, true),
      fld('newreq-dateb', 'A day you are off now (the other captain will work)', dateBIn, null, true),
      fld('newreq-time', 'Time', timeIn, null, true),
      fld('newreq-partner', 'The other captain', partnerIn, null, true),
      fld('newreq-note', 'Note (optional)', noteIn),
      h('div', { class: 'field field-check' }, approveCb, h('label', { for: 'newreq-approve' }, t('Approve immediately')), h('small', {}, t('When checked, the request is created and approved in one step with its full effect (leave days recorded, shift end changed, swaps applied). When unchecked, it goes to the normal pending list (swaps wait for the other captain first).'))),
      err,
      h('div', { class: 'form-actions' }, button(t('Close'), { on: { click: () => m.close() } }), button(t('Create'), { kind: 'primary', id: 'btn-newreq-send', on: { click: submit } })));

    const paint = () => {
      const ty = typeSel.value;
      const show = { 'wrap-newreq-leave': ty === 'LEAVE', 'wrap-newreq-to': ty === 'LEAVE', 'wrap-newreq-dateb': ty === 'OFF_SWAP', 'wrap-newreq-time': ty === 'EARLY_LEAVE' || ty === 'LATE_PERMISSION', 'wrap-newreq-partner': ty === 'SHIFT_SWAP' || ty === 'OFF_SWAP' };
      for (const id in show) { const el = body.querySelector(`#${id}`); if (el) el.hidden = !show[id]; }
    };
    typeSel.addEventListener('change', paint); paint();

    async function submit() {
      err.hidden = true;
      const ty = typeSel.value, empId = empIn.value.trim().toUpperCase();
      if (!empId) return showErr(t('Choose the captain'));
      if (capList.length && !capList.some((c) => c.employee_id === empId)) return showErr(t('Unknown captain ID.'));
      const payload = { employee_id: empId, type: ty, approve: approveCb.checked, note: noteIn.value.trim() || undefined };
      if (ty === 'LEAVE') {
        payload.leave_type = leaveSel.value; payload.date_from = fromIn.value; payload.date_to = toIn.value || fromIn.value;
        if (!payload.date_from) return showErr(t('From') + ' - ' + t('must be a date'));
      } else if (ty === 'SHIFT_SWAP' || ty === 'OFF_SWAP') {
        payload.date_from = fromIn.value; payload.partner_id = partnerIn.value.trim().toUpperCase();
        if (!payload.date_from) return showErr(t('From') + ' - ' + t('must be a date'));
        if (!payload.partner_id) return showErr(t('Choose the other captain first.'));
        if (payload.partner_id === empId) return showErr(t('The two captains must be different.'));
        if (ty === 'OFF_SWAP') payload.date_b = dateBIn.value;
      } else {
        payload.date_from = fromIn.value; payload.time_value = timeIn.value;
        if (!payload.date_from) return showErr(t('From') + ' - ' + t('must be a date'));
        if (!payload.time_value) return showErr(t('Time') + ' - ' + t('must be a time'));
      }
      const btn = body.querySelector('#btn-newreq-send'); if (btn) btn.disabled = true;
      try {
        const res = await ctx.api.call('adminCreateRequest', payload);
        m.close();
        const st = res.request && res.request.status;
        toast(res.result || (res.approved ? t('Request created and approved') : st === 'PENDING_PARTNER' ? t('Request created - waiting for the other captain') : t('Request created - waiting for the admin')), 'ok', 8000);
        if (onDone) onDone();
      } catch (e) { showErr(errorMessage(e)); } finally { if (btn) btn.disabled = false; }
    }

    m.setBody(body);
  })();
  return m;
}

export async function requestsPage(ctx) {
  // ── d70: auto-refresh ذكي ─────────────────────────────────────────
  // d108: التردد الفعلي بقى 120 ثانية بدل 30 (توفير في الـ quota) — pendingCount
  // لسه بيتحدث مع كل reload عشان البادج البرتقالي وعدّاد «مستني قرارك»
  let pendingCount = 0;
  let autoMs = 300000; // 5 دقائق افتراضي
  // ─────────────────────────────────────────────────────────────────

  const lp = listPage({
    filters: [
      { name: 'status', label: 'Status', type: 'select', options: STATUS.map((s) => opt(s[0], t(s[1]))), value: '' }, // d106: الافتراضي بقى «الكل» — طلب السواب لسه PENDING_PARTNER (مستني الكابتن التاني يوافق) كان مبيظهرش للأدمن خالص والفلتر القديم كان بيخفيه فاعتقدوا إن الطلب ضاع — دلوقتي أحدث طلب يظهر فوق على طول بأي حالة
      { name: 'type', label: 'Type', type: 'select', options: TYPES.map((s) => opt(s[0], t(s[1]))) },
      { name: 'employee_id', label: 'Employee ID' }
    ],
    columns: [
      { key: 'created_at', label: 'Sent', render: (r) => fmtDateTime(r.created_at) },
      { key: 'type', label: 'Type', render: (r) => requestTypeLabel(r) },
      { key: 'summary', label: 'Request' },
      { key: 'status', label: 'Status', render: (r) => badge(r.status) },
      { key: 'file_count', label: 'Files', render: (r) => (r.file_count ? String(r.file_count) : '-') },
      { key: 'actions', label: 'Actions', render: (r) => button(t('Review'), { small: true, class: 'review', on: { click: () => openReview(ctx, r.request_id, () => lp.reload()) } }) }
    ],
    empty: t('No requests match.'),
    auto: 120000, // ← d108: 120 ثانية بدل 30 — الريكويست الجديد بيبان خلال دقيقتين وأي فلتر/Refresh بيجيب الأحدث فورًا

    async load(f, page) {
      const res = await ctx.api.call('getRequests', { ...clean(f), page, page_size: 50 });

      // لو فيه pending — اعرض badge تنبيه
      pendingCount = res.open_count || 0;
      const pendingBadge = pendingCount > 0
        ? h('span', { style: 'background:#FF5900;color:#fff;border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:700;margin-inline-start:8px' }, `${pendingCount} ${t('pending')}`)
        : null;

      return {
        items: res.items,
        total: res.total,
        page: res.page,
        page_size: res.page_size,
        before: h('p', { class: 'hint', id: 'open-count' },
          t('{n} request(s) waiting for your decision.', { n: res.open_count }),
          pendingBadge
        )
      };
    }
  });

  const canCreate = ctx.user.permissions.includes('manage_requests');
  return {
    el: h('div', {},
      h('h1', {}, t('Requests')),
      h('p', { class: 'hint' }, t('Swaps, leave, sick leave (with proof files) and early leave asked for by captains. Your approval is what changes the schedule; it overrides the Google roster for those days.')),
      canCreate ? h('div', { style: 'margin:10px 0' }, button(t('New request for a captain'), { kind: 'primary', id: 'btn-new-req', on: { click: () => openNewRequestModal(ctx, () => lp.reload()) } })) : null,
      h('p', { class: 'hint', style: 'color:var(--ok)' }, '🔄 ' + t('This page refreshes automatically every 120 seconds.')),
      lp.el
    ),
    destroy: lp.stop
  };
}
