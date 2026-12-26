/** Captain screens: "My schedule" and "Requests" (swaps, leave incl. sick with proof files, early leave). All rules are enforced by the server; this file only collects input and shows results. */
import { h, mount } from '../../core/dom.js';
import { t, getLang } from '../../core/i18n.js';
import { fmtDate, fmtDateTime, fmtTime, todayLocal, addDays } from '../../core/time.js';
import { errorMessage } from '../../core/errors.js';
import { badge, button, buildForm, openModal, spinner, toast, toastError, emptyState, errorBox } from '../../components/ui.js';
import { captureToJpeg, fileToImage } from '../../services/camera.js';

export const MAX_PDF_BYTES = 1000000;
const coded = (code, msg) => Object.assign(new Error(msg), { code });
const TYPE_LABEL = { SHIFT_SWAP: 'Shift swap', OFF_SWAP: 'Days-off swap', EARLY_LEAVE: 'Early leave', LATE_PERMISSION: 'Late permission' }; // d95: كان بينزل الخام LATE_PERMISSION في الجداول
const LEAVE_LABEL = { ANNUAL: 'Annual leave', CASUAL: 'Casual leave', SICK: 'Sick leave', OTHER: 'Other leave' };
export const requestTypeLabel = (r) => t(r.type === 'LEAVE' ? (LEAVE_LABEL[r.leave_type] || 'Leave') : (TYPE_LABEL[r.type] || r.type));
const weekday = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString(getLang() === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'short', timeZone: 'UTC' }); // d79: كانت بلمغة الجهاز — بتظهر Wed في النسخة العربية

/* ---------------- My schedule ---------------- */
export function createScheduleView({ api }) {
  const el = h('div', { id: 'schedule-view' });
  async function refresh() {
    mount(el, spinner());
    try {
      const r = await api.call('getMySchedule', { days: 14 }), b = r.balance;
      mount(el, h('section', { class: 'card', id: 'balance-card' }, h('h2', {}, t('Annual leave balance {y}', { y: b.year })),
        h('p', { class: 'big', id: 'balance-remaining' }, t('{n} days left', { n: b.remaining })),
        h('p', { class: 'hint' }, t('{e} per year · used {u} · waiting for approval {p}. Casual leave is taken from the same balance. At most {w} leave days per week.', { e: b.entitlement, u: b.used, p: b.pending, w: b.per_week_limit }))),
      h('section', { class: 'card' }, h('h2', {}, t('My schedule - next 14 days')), h('ul', { class: 'sched-list', id: 'schedule-list' }, r.days.map((d) => {
        const a = d.assignment, what = a ? h('span', {}, h('strong', {}, `${a.start_time} - ${a.end_time}`), ' · ', a.branch_name, a.end_overridden ? h('span', {}, ' ', badge('EARLY_LEAVE_SET', t('early leave'))) : null)
          : d.leave ? badge(d.leave.leave_type === 'SICK' ? 'ON_LEAVE' : 'ON_LEAVE', t(LEAVE_LABEL[d.leave.leave_type] || 'Leave')) : h('span', { class: 'hint' }, t('Day off'));
        return h('li', { class: d.date === todayLocal() ? 'today' : '', 'data-date': d.date }, h('span', { class: 'day' }, `${weekday(d.date)} ${fmtDate(d.date)}`), ' ', what, d.pending.length ? h('span', {}, ' ', badge('PENDING_ADMIN', t('request pending'))) : null);
      }))));
    } catch (e) { mount(el, errorBox(e), button(t('Retry'), { on: { click: refresh } })); }
  }
  return { el, refresh };
}

/* ---------------- file preparation (sick leave proof) ---------------- */
function toBase64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return globalThis.btoa(s); }
function readBuffer(file) { return new Promise((resolve, reject) => { const r = new globalThis.FileReader(); r.onload = () => resolve(r.result); r.onerror = () => reject(coded('INVALID_FILE', t('This file could not be read.'))); r.readAsArrayBuffer(file); }); } // FileReader works in every browser (Blob.arrayBuffer is missing in older ones)
export async function prepareProofFile(file) {
  if (file.type === 'application/pdf') {
    if (file.size > MAX_PDF_BYTES) throw coded('IMAGE_TOO_LARGE', t('This PDF is larger than 1 MB. Take photos of its pages instead.'));
    return { base64: toBase64(new Uint8Array(await readBuffer(file))), mime: 'application/pdf', name: file.name };
  }
  if (!/^image\//.test(file.type)) throw coded('INVALID_FILE', t('Only photos and PDF files can be attached.'));
  const p = await captureToJpeg(await fileToImage(file), 700000, { maxDim: 1600 }); // readable but small
  return { base64: p.base64, mime: p.mime, name: String(file.name || 'proof').replace(/\.\w+$/, '') + '.jpg' };
}
export async function uploadProofAndSubmit(api, requestId, files, onProgress) {
  for (let i = 0; i < files.length; i++) {
    onProgress && onProgress(t('Uploading file {i} of {n}...', { i: i + 1, n: files.length }));
    const f = await prepareProofFile(files[i]);
    await api.call('attachRequestFile', { request_id: requestId, file_base64: f.base64, file_mime: f.mime, file_name: f.name });
  }
  onProgress && onProgress(t('Sending the request...'));
  return api.call('submitRequest', { request_id: requestId });
}

/* ---------------- Requests ---------------- */
function partnerPicker(api, onPick) {
  let chosen = null; const out = h('p', { class: 'hint', id: 'partner-chosen' }, t('Nobody selected yet.')), list = h('div', { id: 'partner-results' }), q = h('input', { type: 'search', id: 'partner-q', placeholder: t('Type part of the colleague name'), autocomplete: 'off', maxlength: 40 });
  const search = async () => {
    mount(list, spinner());
    try {
      const r = await api.call('searchColleagues', { q: q.value.trim() });
      if (!r.items.length) return mount(list, emptyState(t('No colleague found.')));
      mount(list, ...r.items.map((i) => button(`${i.name} (${i.employee_id})`, { small: true, on: { click: () => { chosen = i; if (onPick) onPick(i); mount(out, t('Selected: {n}', { n: `${i.name} (${i.employee_id})` })); mount(list); } } })));
    } catch (e) { mount(list, errorBox(e)); }
  };
  return { value: () => chosen, el: h('div', { class: 'field' }, h('label', { for: 'partner-q' }, t('The other captain'), h('span', { class: 'req' }, ' *')), h('div', { class: 'btn-row' }, q, button(t('Search'), { id: 'btn-partner-search', on: { click: search } })), list, out) };
}
const needPartner = (picker) => { if (!picker.value()) throw coded('VALIDATION_ERROR', t('Choose the other captain first.')); return picker.value().employee_id; };

export function createRequestsView({ api, onChange }) {
  const el = h('div', { id: 'requests-view' }); let modal = null;
  const done = (msg) => { if (modal) modal.close(); toast(msg, 'ok'); refresh(); if (onChange) onChange(); };

  function formModal(title, fields, extraTop, extraBottom, submit, values) {
    const f = buildForm(fields, values || {}, { submitLabel: t('Send request'), onSubmit: submit });
    if (extraBottom) f.el.insertBefore(extraBottom, f.el.querySelector('.form-actions') || null);
    modal = openModal({ title, body: h('div', {}, extraTop || null, f.el) }); return f;
  }
  function swapShift() {
    const picker = partnerPicker(api);
    formModal(t('Swap shift'), [{ name: 'date_from', label: 'Date of the shifts to swap', type: 'date', required: true, min: todayLocal() }, { name: 'note', label: 'Note (optional)', type: 'textarea', max: 300 }],
      h('p', { class: 'hint' }, t('You and the other captain both work on this date with different shifts. After you send it, the other captain must agree, then the admin must approve.')), picker.el,
      async (v) => { await api.call('createRequest', { type: 'SHIFT_SWAP', partner_id: needPartner(picker), date_from: v.date_from, note: v.note || undefined }); done(t('Request sent to the other captain')); });
  }
  // d111/d113: تبديل الأواف بالدوس على الأيام بدل تواريخ خام — أيام أواف الكابتن من getMySchedule.
  // لو الجدول ماجاش، بنرجع للفورم اليدوي القديم زي ما هو. الـpayload نفسه بالظبط (date_from/date_b).
  function swapOffManual() {
    const picker = partnerPicker(api);
    formModal(t('Swap days off'), [{ name: 'date_from', label: 'A day you work now (you will be off)', type: 'date', required: true, min: todayLocal() }, { name: 'date_b', label: 'A day you are off now (you will work)', type: 'date', required: true, min: todayLocal() }, { name: 'note', label: 'Note (optional)', type: 'textarea', max: 300 }],
      h('p', { class: 'hint' }, t('The other captain is off on your first date and works on your second date, and takes your working day while you take theirs.')), picker.el,
      async (v) => { await api.call('createRequest', { type: 'OFF_SWAP', partner_id: needPartner(picker), date_from: v.date_from, date_b: v.date_b, note: v.note || undefined }); done(t('Request sent to the other captain')); });
  }
  // d113: فورم الكابتن v3 — كل كابتن عنده يومين أواف في الأسبوع، والسواب يوم أو اليومين حسب الحالة.
  // الكابتن بيختار زميله من قائمة بحث، وبعدين يدوس على يوم أواف من عنده (كارت أخضر، من getMySchedule)
  // ويوم أواف من عند زميله (كارت برتقالي، بيختاره بنفسه — زميله عارف بالتبديلة أصلًا، فمفيش endpoint جديد).
  // زوج واحد أو زوجين (علامة 1 و2)، وكل زوج بيتبعت طلب OFF_SWAP لوحده زي الأدمن بالظبط:
  // date_from = يوم أواف الزميل (الكابتن شغال فيه دلوقتي وهيبقى أواف) · date_b = يوم أواف الكابتن (هيشتغله).
  async function swapOff() {
    let days = null;
    // d115: 28 يوم (السيرفر بيقبل لحد 31) عشان اختيار الأسبوع يغطي 4 أسابيع زي الأدمن — من غير تعديل سيرفر
    try { const r = await api.call('getMySchedule', { days: 28 }); days = (r && r.days) || null; } catch (e) { days = null; }
    if (!days || !days.length) return swapOffManual();
    let partner = null, sending = false, period = 0;
    const today0 = days[0].date;
    const PERIODS = [0, 1, 2, 3].map((i) => ({ from: addDays(today0, i * 7), to: addDays(today0, i * 7 + 6),
      label: ['Current week', 'Next week', 'In 2 weeks', 'In 3 weeks'][i] }));
    const inPeriod = (d) => d >= PERIODS[period].from && d <= PERIODS[period].to;
    let pairs = [{ mine: '', theirs: '' }]; // mine = date_b · theirs = date_from
    const lbl = (d) => `${weekday(d)} ${d.slice(8)}/${d.slice(5, 7)}`;
    const byDate = {}; days.forEach((d) => { byDate[d.date] = d; });
    const complete = () => pairs.filter((p) => p.mine && p.theirs);
    const partial = () => pairs.some((p) => (p.mine && !p.theirs) || (!p.mine && p.theirs));

    /* اختيار الزميل: بحث وانت بتكتب، والنتائج صفوف تدوس عليها */
    const q = h('input', { type: 'search', id: 'swapoff-partner-q', placeholder: t('Type part of the colleague name'), autocomplete: 'off', maxlength: 40 });
    const results = h('div', { id: 'swapoff-partner-results' });
    const chosenLine = h('p', { class: 'hint', id: 'swapoff-partner-chosen' }, t('Nobody selected yet.'));
    let seq = 0, timer = null;
    async function search() {
      const my = ++seq, query = q.value.trim();
      mount(results, h('p', { class: 'hint' }, t('Searching...')));
      try {
        const r = await api.call('searchColleagues', { q: query });
        if (my !== seq) return;
        const items = (r && r.items) || [];
        if (!items.length) return mount(results, h('p', { class: 'hint' }, query ? t('No colleague found.') : t('Type part of the colleague name')));
        mount(results, items.map((i) => h('button', { type: 'button', class: 'swapoff-partner-row' + (partner && partner.employee_id === i.employee_id ? ' swapoff-partner-sel' : ''),
          dataset: { id: i.employee_id },
          on: { click: () => { partner = i; q.value = i.name; mount(results); render(); } } },
          h('strong', {}, i.name), ' ', h('small', { class: 'hint' }, i.employee_id),
          partner && partner.employee_id === i.employee_id ? ' ✓' : null)));
      } catch (e) { if (my === seq) mount(results, errorBox(e)); }
    }
    q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 250); });

    const periodBox = h('div', { id: 'swapoff-periods' }); // d115: أزرار اختيار الأسبوع فوق الكروت
    const cardsBox = h('div', { id: 'swapoff-cards' });
    const schedAlert = h('div', { id: 'swapoff-sched-alert' }); // d115: تنبيه لو جدول الكابتن نفسه ناقص التعيينات
    const summary = h('div', { class: 'swap-summary', id: 'swapoff-summary' });
    const err = h('p', { class: 'form-error', id: 'swapoff-error', hidden: true });
    const noteIn = h('textarea', { id: 'swapoff-note', rows: 2, maxlength: 300, placeholder: t('Note (optional)') });

    function pick(side, date) {
      const at = pairs.findIndex((p) => p[side] === date);
      if (at >= 0) pairs[at][side] = ''; // دوسة تانية على نفس اليوم بتلغي اختياره
      else {
        let target = pairs.find((p) => !p[side]);
        if (!target && pairs.length < 2) { target = { mine: '', theirs: '' }; pairs.push(target); }
        if (!target) target = pairs[1]; // زوجين كاملين: الاختيار الجديد بيحل محل طرف الزوج التاني
        target[side] = date;
      }
      if (pairs.length > 1 && !pairs[1].mine && !pairs[1].theirs) pairs.pop();
      render();
    }
    const badgeOf = (side, date) => { const i = pairs.findIndex((p) => p[side] === date); return i >= 0 ? h('span', { class: 'chip-badge' }, String(i + 1)) : null; };

    function mineChip(d) {
      const sel = pairs.some((p) => p.mine === d.date);
      return h('button', { type: 'button', disabled: !!d.leave,
        class: 'chip chip-btn' + (sel ? ' chip-sel-a' : '') + (d.leave ? ' chip-dim' : ''),
        dataset: { date: d.date, side: 'mine' }, 'aria-pressed': sel ? 'true' : 'false',
        on: { click: () => pick('mine', d.date) } },
        badgeOf('mine', d.date), lbl(d.date),
        d.leave ? h('small', {}, ' · ' + t('On leave')) : null,
        d.pending && d.pending.length ? h('small', { style: 'opacity:.75' }, ' · ' + t('request pending')) : null);
    }
    function theirsChip(d) {
      // يوم أواف الزميل لازم يكون يوم الكابتن شغال فيه (هيبقى أواف فيه) — أيام أواف/إجازة الكابتن معطلة
      const ok = !!d.assignment && !d.leave, sel = pairs.some((p) => p.theirs === d.date);
      return h('button', { type: 'button', disabled: !ok,
        class: 'chip chip-btn' + (sel ? ' chip-sel-b' : '') + (!ok ? ' chip-dim' : ''),
        dataset: { date: d.date, side: 'theirs' }, 'aria-pressed': sel ? 'true' : 'false',
        title: ok ? '' : t(d.leave ? 'You are on leave that day' : 'You are off that day too'),
        on: { click: () => pick('theirs', d.date) } },
        badgeOf('theirs', d.date), lbl(d.date),
        ok ? h('small', {}, ` · ${d.assignment.start_time}-${d.assignment.end_time}`)
          : h('small', {}, ' · ' + t(d.leave ? 'You are on leave' : 'You are off too')));
    }

    function render() {
      chosenLine.textContent = partner ? t('Selected: {n}', { n: `${partner.name} (${partner.employee_id})` }) : t('Nobody selected yet.');
      // d115: أزرار الفترات — الاختيار من فترة بيفضل محفوظ لو بدّلت (الملخص بيوريه)
      const rng = (p) => `${p.from.slice(8)}/${p.from.slice(5, 7)} – ${p.to.slice(8)}/${p.to.slice(5, 7)}`;
      mount(periodBox, [h('small', { class: 'hint' }, t('Which week are you editing the days off in?')),
        h('div', { class: 'tabs', role: 'tablist' }, PERIODS.map((p, i) =>
          h('button', { type: 'button', class: 'btn btn-small' + (period === i ? ' active' : ''), dataset: { period: String(i) },
            'aria-pressed': period === i ? 'true' : 'false',
            on: { click: () => { period = i; render(); } } }, t(p.label), ' · ', rng(p))))]);
      const mineDays = days.filter((d) => !d.assignment && inPeriod(d.date));
      mount(cardsBox, h('div', { class: 'swap-cards' },
        h('div', { class: 'swap-card swap-card-a', id: 'swapoff-mine' },
          h('strong', {}, '🟢 ' + t('Your days off')),
          h('p', { class: 'hint', style: 'margin:4px 0 0' }, t('Pick the day you give up')),
          h('div', { class: 'chips' }, mineDays.length ? mineDays.map(mineChip) : h('span', { class: 'chip' }, t('No days off this week')))),
        h('div', { class: 'swap-card swap-card-b', id: 'swapoff-theirs' },
          h('strong', {}, '🟠 ' + (partner ? t('Days off of {p}', { p: partner.name }) : t("Your colleague's days off"))),
          partner
            ? h('p', { class: 'hint', style: 'margin:4px 0 0' }, t('Pick his day off that you take - you choose it yourself, he already knows about the swap.'))
            : h('p', { class: 'hint', style: 'margin:4px 0 0' }, t('Choose your colleague first - then pick his day off here.')),
          partner ? h('div', { class: 'chips' }, days.filter((d) => inPeriod(d.date)).map(theirsChip)) : null)));
      /* d115: نفس لخبطة الأدمن — اليوم اللي مالوش تعيين بيبان أواف، فلو شيفتات الأسبوع
         لسه ما اتعينتش الكابتن يبان أواف كل يوم وكل أيام زميله مقفولة. أكتر من 3 أواف
         (من غير إجازة) في أسبوع واحد = جدول ناقص غالبًا (الطبيعي يومين/أسبوع). */
      const myOffCount = days.filter((d) => inPeriod(d.date) && !d.assignment && !d.leave).length;
      const myWorkCount = days.filter((d) => inPeriod(d.date) && d.assignment && !d.leave).length;
      mount(schedAlert, myOffCount > 3 ? [h('div', { class: 'alert alert-warn', id: myWorkCount ? 'swapoff-schedwarn' : 'swapoff-noswap', style: 'margin-top:10px' },
        myWorkCount
          ? t('Note: you appear off on far more days than usual this week - your shifts for part of this week may not be assigned yet. You can still swap the available days, or try another week above.')
          : t('No day can be swapped this week: you appear off every day this week, so your shifts for this week are probably not assigned yet. Try another week above, or ask your admin to assign the schedule first.'))] : []);
      const ready = complete(), nodes = [];
      if (partner && ready.length) {
        ready.forEach((p, i) => {
          // d114: الشيفتات بتتبدل مع أيام الأواف — يوم أواف الزميل هو هيغطي شيفتك (معروفة من جدولك)،
          // ويوم أوافك انت هتغطي شيفت زميلك (مواعيده مش معروفة هنا فمنخترعش وقت)
          const myShift = byDate[p.theirs] && byDate[p.theirs].assignment;
          const shiftTxt = myShift ? `${myShift.start_time}\u2192${myShift.end_time}${myShift.branch_name ? ' ' + myShift.branch_name : ''}` : '';
          nodes.push(h('div', { style: 'margin:0 0 8px', id: 'swapoff-pair-' + i },
            h('p', { style: 'margin:0 0 4px' },
              t('Swap {n}: you will be off {x} instead of {y} \u21c4 {p} will be off {y} instead of {x}.', { n: i + 1, x: lbl(p.theirs), y: lbl(p.mine), p: partner.name })),
            h('p', { class: 'swap-shift-line', id: 'swapoff-shiftline-a' + i, style: 'margin:0 0 4px' },
              '🔁 ' + t('{d}: {p} covers your shift {s} \u00b7 you off', { d: lbl(p.theirs), p: partner.name, s: shiftTxt })),
            h('p', { class: 'swap-shift-line', id: 'swapoff-shiftline-b' + i, style: 'margin:0' },
              '🔁 ' + t("{d}: you cover {p}'s shift \u00b7 {p} off", { d: lbl(p.mine), p: partner.name }))));
        });
        const myOffs = days.filter((d) => !d.assignment && !d.leave).map((d) => d.date);
        const myAfter = myOffs.filter((d) => !ready.some((p) => p.mine === d)).concat(ready.map((p) => p.theirs)).sort();
        nodes.push(h('table', { class: 'swap-table' },
          h('tr', {}, h('th', {}, ''), h('th', {}, t('Before')), h('th', {}, t('After'))),
          h('tr', {}, h('td', {}, t('You')), h('td', {}, myOffs.map(lbl).join(' · ')), h('td', {}, h('strong', {}, myAfter.map(lbl).join(' · ')))),
          h('tr', {}, h('td', {}, partner.name), h('td', {}, ready.map((p) => lbl(p.theirs)).join(' · ')), h('td', {}, h('strong', {}, ready.map((p) => lbl(p.mine)).join(' · '))))));
      }
      if (!partner) nodes.push(h('p', { style: 'margin:0' }, t('Choose your colleague above first.')));
      else if (!ready.length && !partial()) nodes.push(h('p', { style: 'margin:0' }, t('Tap one of your days off and one of his - that is one swap.')));
      else if (partial()) nodes.push(h('p', { style: 'margin:0' }, pairs.some((p) => p.mine && !p.theirs)
        ? t('Good - now tap one of his days off to complete the swap.')
        : t('Good - now tap one of your days off to complete the swap.')));
      pairs.forEach((p, i) => {
        if (pairs.length < 2 && !p.mine && !p.theirs) return;
        nodes.push(h('p', { style: 'margin:8px 0 0' },
          t('Swap {n}', { n: i + 1 }) + ': ' + (p.mine ? lbl(p.mine) : '…') + ' ⇄ ' + (p.theirs ? lbl(p.theirs) : '…') + ' ',
          button(t('Remove swap {n}', { n: i + 1 }), { small: true, class: 'swapoff-remove', dataset: { pair: i },
            on: { click: () => { pairs.splice(i, 1); if (!pairs.length) pairs = [{ mine: '', theirs: '' }]; render(); } } })));
      });
      if (pairs.length === 1 && ready.length === 1) nodes.push(h('p', { style: 'margin:8px 0 0' },
        button(t('Add a second swap (optional)'), { small: true, id: 'btn-swapoff-pair2',
          on: { click: () => { pairs.push({ mine: '', theirs: '' }); render(); } } })));
      mount(summary, nodes);
    }
    render();

    const sendBtn = button(t('Send request'), { kind: 'primary', id: 'btn-swapoff-send', on: { click: send } });
    async function send() {
      if (sending) return;
      err.hidden = true;
      try {
        if (!partner) throw coded('VALIDATION_ERROR', t('Choose the other captain first.'));
        const ready = complete();
        if (!ready.length) throw coded('VALIDATION_ERROR', t('Tap one of your days off and one of his - that is one swap.'));
        if (partial()) throw coded('VALIDATION_ERROR', t('Complete the second swap or remove it.'));
        sending = true; sendBtn.disabled = true;
        let sent = 0;
        for (const p of ready) {
          try {
            await api.call('createRequest', { type: 'OFF_SWAP', partner_id: partner.employee_id, date_from: p.theirs, date_b: p.mine, note: noteIn.value.trim() || undefined });
            sent++;
          } catch (e) {
            // نجاح جزئي: نشيل اللي اتبعت عشان إعادة المحاولة ما تبعتش المكرر
            if (sent) { pairs = pairs.slice(sent); render(); }
            throw coded(e.code || 'ERROR', sent ? t('{n} of the swaps were created OK, then this one failed', { n: sent }) + ': ' + errorMessage(e) : errorMessage(e));
          }
        }
        done(t('Request sent to the other captain'));
      } catch (e) { err.hidden = false; err.textContent = errorMessage(e); }
      finally { sending = false; sendBtn.disabled = false; }
    }
    modal = openModal({ title: t('Swap days off'), body: h('div', { id: 'swapoff-form' },
      h('p', { class: 'hint' }, t('Tap one of your days off and one of his - that is one swap. Tap another pair if you are swapping both days.')),
      h('div', { class: 'field' }, h('label', { for: 'swapoff-partner-q' }, t('The other captain'), h('span', { class: 'req' }, ' *')), q, results, chosenLine),
      periodBox,
      cardsBox,
      schedAlert,
      summary,
      h('div', { class: 'field' }, h('label', { for: 'swapoff-note' }, t('Note (optional)')), noteIn),
      err,
      h('div', { class: 'form-actions' },
        button(t('Close'), { on: { click: () => modal.close() } }),
        sendBtn)) });
    search(); // لو البحث الفاضي بيرجع قائمة، تظهر على طول؛ لو لا، بيطلب يكتب الاسم
  }
  function leave() {
    const fileInput = h('input', { type: 'file', id: 'proof-files', accept: 'image/*,application/pdf', multiple: true }), progress = h('p', { class: 'hint', id: 'proof-progress' });
    const box = h('div', { class: 'field', id: 'proof-box', hidden: true }, h('label', { for: 'proof-files' }, t('Proof (medical report)'), h('span', { class: 'req' }, ' *')), fileInput, h('small', {}, t('Up to 5 photos or PDF files (PDF up to 1 MB). The admin will review them.')), progress);
    const f = formModal(t('Request leave'), [{ name: 'leave_type', label: 'Type', type: 'select', options: [{ value: 'ANNUAL', label: t('Annual leave') }, { value: 'CASUAL', label: t('Casual leave (deducted from annual)') }, { value: 'SICK', label: t('Sick leave') }, { value: 'OTHER', label: t('Other leave') }] },
      { name: 'date_from', label: 'From', type: 'date', required: true }, { name: 'date_to', label: 'To', type: 'date', required: true }, { name: 'note', label: 'Note (optional)', type: 'textarea', max: 300 }], null, box, async (v) => {
      const body = { type: 'LEAVE', leave_type: v.leave_type, date_from: v.date_from, date_to: v.date_to || v.date_from, note: v.note || undefined };
      if (v.leave_type !== 'SICK') { await api.call('createRequest', body); return done(t('Request sent to the admin')); }
      const files = [...fileInput.files]; if (!files.length) throw coded('FILE_REQUIRED', t('Attach at least one proof file (medical report).')); if (files.length > 5) throw coded('TOO_MANY_FILES', t('At most 5 files.'));
      const { request } = await api.call('createRequest', body); try { await uploadProofAndSubmit(api, request.request_id, files, (m) => { progress.textContent = m; }); } catch (e) { refresh(); throw e; }
      done(t('Sick leave request sent to the admin'));
    });
    const sel = f.el.querySelector('[name=leave_type]'); sel.addEventListener('change', () => { box.hidden = sel.value !== 'SICK'; });
  }
  function early() {
    // d94: طلب الانصراف المبكر بعد منتصف الليل — الشيفت اللي لسه شغال يومه «أمس» مش «النهاردة».
    // الفورم بيسمح باختيار أمس + بينده getTodaySchedule (نفس مصدر صفحة الهوم) عشان يحدد يوم الشيفت الشغال
    // ونهايته الفعلية (بعد موافقات الإيرلى ليف) ويعرضها — نفس اللي السيرفر (S30) بيحسمه.
    const today = todayLocal(), yest = addDays(today, -1);
    const shiftHint = h('p', { class: 'hint', id: 'early-shift-hint' }, t('Checking your current shift...'));
    const f = formModal(t('Early leave'), [{ name: 'date_from', label: 'Date', type: 'date', required: true, value: today, min: yest, max: today }, { name: 'time_value', label: 'I will leave at', type: 'time', required: true }, { name: 'note', label: 'Reason (optional)', type: 'textarea', max: 300 }],
      h('div', {}, shiftHint, h('p', { class: 'hint' }, t('If the admin approves, your shift ends at this time. If not, your shift stays as it is.'))), null,
      async (v) => { await api.call('createRequest', { type: 'EARLY_LEAVE', date_from: v.date_from, time_value: v.time_value, note: v.note || undefined }); done(t('Request sent to the admin')); });
    let touched = false;
    const markTouched = () => { touched = true; };
    f.inputs.date_from.addEventListener('input', markTouched); f.inputs.date_from.addEventListener('change', markTouched);
    (async () => {
      let c = null; try { c = await api.call('getTodaySchedule', {}); } catch (e) { c = null; }
      const a = c && c.assignment;
      const live = !!(c && a && a.work_date && (c.window_state === 'OPEN' || (c.attendance && c.attendance.state === 'CHECKED_IN')));
      if (!live) { shiftHint.textContent = t('If the running shift started yesterday, choose yesterday as the date.'); return; }
      const inp = f.inputs.date_from;
      if (!touched && (inp.value === today || inp.value === yest)) { inp.value = a.work_date; shiftHint.textContent = t('Date set to the running shift day ({d}).', { d: fmtDate(a.work_date) }); }
      else shiftHint.textContent = t('Running shift: {d} · from {s} to {e}', { d: fmtDate(a.work_date), s: fmtTime(a.scheduled_start), e: fmtTime(a.scheduled_end) });
      shiftHint.textContent += ' · ' + t('The request must be at least 15 minutes before the shift end.');
    })();
  }
  function continueSick(r) {
    const fileInput = h('input', { type: 'file', id: 'proof-files', accept: 'image/*,application/pdf', multiple: true }), progress = h('p', { class: 'hint', id: 'proof-progress' }), err = h('div', { class: 'form-error', hidden: true });
    modal = openModal({ title: t('Add proof and send'), body: h('div', {}, h('p', {}, r.summary), h('div', { class: 'field' }, fileInput), progress, err), actions: [button(t('Send'), { kind: 'primary', id: 'btn-sick-send', on: { click: async () => {
      try { if (!fileInput.files.length) throw coded('FILE_REQUIRED', t('Attach at least one proof file (medical report).')); await uploadProofAndSubmit(api, r.request_id, [...fileInput.files], (m) => { progress.textContent = m; }); done(t('Sick leave request sent to the admin')); } catch (e) { err.hidden = false; err.textContent = errorMessage(e); } } } }), button(t('Close'), { on: { click: () => modal.close() } })] });
  }
  async function answer(r, decision) {
    if (decision === 'APPROVE') { try { await api.call('respondToRequest', { request_id: r.request_id, decision }); toast(t('You agreed. Now the admin decides.'), 'ok'); refresh(); } catch (e) { toastError(e); refresh(); } return; }
    modal = openModal({ title: t('Decline swap'), body: buildForm([{ name: 'note', label: 'Reason (optional)', type: 'textarea', max: 300 }], {}, { submitLabel: t('Decline'), onSubmit: async (v) => { await api.call('respondToRequest', { request_id: r.request_id, decision, note: v.note || undefined }); modal.close(); toast(t('Swap declined'), 'ok'); refresh(); } }).el });
  }
  async function cancel(r) { try { await api.call('cancelRequest', { request_id: r.request_id }); toast(t('Request cancelled'), 'ok'); refresh(); if (onChange) onChange(); } catch (e) { toastError(e); refresh(); } }

  const statusLabel = { DRAFT: 'Draft - proof not sent yet', PENDING_PARTNER: 'Waiting for the other captain', PENDING_ADMIN: 'Waiting for the admin', APPROVED: 'Approved', REJECTED: 'Rejected by the admin', REJECTED_BY_PARTNER: 'Declined by the other captain', CANCELLED: 'Cancelled', EXPIRED: 'Expired' };
  const card = (r, incoming) => h('li', { class: 'req', id: `req-${r.request_id}`, 'data-status': r.status }, h('strong', {}, requestTypeLabel(r)), ' ', badge(r.status, t(statusLabel[r.status] || r.status)), h('p', {}, r.summary),
    r.admin_note ? h('p', { class: 'hint' }, t('Admin: {n}', { n: r.admin_note })) : null, r.partner_note ? h('p', { class: 'hint' }, t('Colleague: {n}', { n: r.partner_note })) : null, r.result && r.status === 'APPROVED' ? h('p', { class: 'hint' }, r.result) : null,
    h('p', { class: 'hint' }, fmtDateTime(r.created_at)),
    h('span', { class: 'btn-row' }, incoming && r.can_respond ? [button(t('Agree'), { kind: 'primary', small: true, class: 'req-agree', on: { click: () => answer(r, 'APPROVE') } }), button(t('Decline'), { small: true, class: 'req-decline', on: { click: () => answer(r, 'REJECT') } })] : null,
      r.status === 'DRAFT' ? button(t('Add proof and send'), { small: true, class: 'req-continue', on: { click: () => continueSick(r) } }) : null, r.can_cancel ? button(t('Cancel request'), { small: true, class: 'req-cancel', on: { click: () => cancel(r) } }) : null));

  async function refresh() {
    mount(el, spinner());
    try {
      const r = await api.call('getMyRequests', {});
      mount(el, h('section', { class: 'card' }, h('h2', {}, t('New request')), h('div', { class: 'btn-row' }, button(t('Swap shift'), { id: 'btn-new-swap', on: { click: swapShift } }), button(t('Swap days off'), { id: 'btn-new-offswap', on: { click: swapOff } }),
        button(t('Leave'), { id: 'btn-new-leave', on: { click: leave } }), button(t('Early leave'), { id: 'btn-new-early', on: { click: early } }))),
      r.incoming.length ? h('section', { class: 'card', id: 'incoming-card' }, h('h2', {}, t('Waiting for your answer')), h('ul', { class: 'req-list' }, r.incoming.map((x) => card(x, true)))) : null,
      h('section', { class: 'card' }, h('h2', {}, t('My requests')), r.mine.length ? h('ul', { class: 'req-list', id: 'my-requests' }, r.mine.map((x) => card(x, false))) : emptyState(t('You have no requests yet.'))));
    } catch (e) { mount(el, errorBox(e), button(t('Retry'), { on: { click: refresh } })); }
  }
  return { el, refresh };
}
