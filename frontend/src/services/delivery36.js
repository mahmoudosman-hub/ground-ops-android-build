/**
 * Ground OPS - Delivery 36 (d49) — فك زحمة تغيير الشيفتات
 * ------------------------------------------------------------
 * المشكلة: وقت تبديل الشيفتات كباتن كتير بيضغطوا check in/out في نفس
 * اللحظة، فالسيرفر بيرد "SERVER_BUSY" (مشغول) والتطبيق يبان عالق.
 *
 * الحل من جهة التطبيق:
 * 1) أي رد "مشغول" من السيرفر بيحاول تلقائيًا مرتين كمان (بهدوء
 *    ثانية ونص / تلات ثواني) مع شريط صغير بيوضح إن في محاولة —
 *    فالكابتن مش محتاج يدوس تاني، العملية بتكمل لوحدها.
 * 2) عمليات الحضور والبريك بياخد تأخير عشوائي صغير (0-500ms) قبل
 *    الإرسال — عشان الدوسات المتزامنة متوصلكش للسيرفر كلها مرة
 *    واحدة وتتصطف في طابور طويل. مش هتحس بيها، بس بتفرق كتير.
 * d75: نص البانر من i18n (t()).
 */
import { t } from '../core/i18n.js'; // d75
(function () {
  'use strict';

  var origFetch = window.fetch.bind(window);
  var JITTER_ACTIONS = ['checkIn', 'checkOut', 'startBreak', 'endBreak'];
  // d116 (S53+S54): «Server is busy» ما تظهرش للمستخدم في أي مكان.
  // كل كتابة مستخدم (حضور/بريك/موافقة/CRUD/طلبات/إعدادات/دخول...)
  // بتعيد المحاولة تلقائيًا لحد 8 مرات بتهدئة متدرجة مع بانر
  // «بنحاول تاني» — مع انتظار السيرفر 25 ثانية في النداء الواحد
  // (S54) الميزانية الكلية بتعدي 4 دقايق زحمة. إعادة المحاولة
  // آمنة: رد «مشغول» معناه العملية ما بدأتش أصلًا على السيرفر،
  // وفوق كده الحضور/الانصراف/البريك/القرار idempotent (S53/S54).
  var WRITE_MAX_RETRIES = 8;
  var WRITE_BACKOFF_MS = [2000, 3000, 5000, 8000, 12000, 15000, 20000, 20000];
  // قراءات/خلفية/نبضات: إعادة صامتة من غير بانر فوق شاشات شغالة
  // (d115) — القايمة والجرس والتحديثات الدورية ونبضة الموقع.
  var READ_MAX_RETRIES = 4;
  var READ_BACKOFF_MS = [1500, 3000, 5000, 8000];
  function isReadAction(action) {
    return /^(get|preview|search|export)/.test(action)
      || action === 'submitLocation' || action === 'warmupPing'
      || action === 'markNotificationsRead' || action === 'prayStatus'
      || action === 'registerPushToken' || action === 'unregisterPushToken'
      || action === 'clientCrashLog';
  }
  var busyBanner = null;
  var inFlight = {}; // d116: نفس النداء وهو شغال = نفس الوعد (منع دوسة مزدوجة)
  var bannerUsers = 0; // d115: عدّاد — نداءين متوازيين ميطفوش بانر بعض

  function showBanner(text) {
    try {
      if (!busyBanner) {
        busyBanner = document.createElement('div');
        busyBanner.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#0a84ff;color:#fff;padding:8px 16px;border-radius:20px;font:600 13px system-ui,-apple-system,sans-serif;z-index:9999999;box-shadow:0 4px 12px rgba(0,0,0,.3);max-width:90vw;text-align:center;';
        document.body.appendChild(busyBanner);
      }
      busyBanner.textContent = text;
    } catch (e) {}
  }
  function hideBanner() {
    try { if (busyBanner) { busyBanner.remove(); busyBanner = null; } } catch (e) {}
  }

  function isBusyBody(j) {
    return !!(j && j.success === false && (
      j.error_code === 'SERVER_BUSY' ||
      (j.details && j.details.retryable === true) ||
      /server is busy/i.test(String(j.message || ''))
    ));
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var isApi = /script\.google\.com|macros/.test(url);
    if (!isApi || !init || init.method !== 'POST' || typeof init.body !== 'string') return origFetch(input, init);

    var parsed = null;
    try { parsed = JSON.parse(init.body); } catch (e) {}
    if (!parsed || !parsed.action) return origFetch(input, init);
    var action = parsed.action;

    var silent = isReadAction(action);
    var maxRetries = silent ? READ_MAX_RETRIES : WRITE_MAX_RETRIES;
    function send() {
      var bannerShown = false;
      function attempt(n) {
        return origFetch(input, init).then(function (res) {
          var ct = '';
          try { ct = (res.headers && res.headers.get && res.headers.get('content-type')) || ''; } catch (e) {}
          if (ct.indexOf('json') < 0) return res;
          return res.clone().json().then(function (j) {
            if (!isBusyBody(j)) return res;
            if (n >= maxRetries) {
              // آخر محاولة: الرسالة تطلع مترجمة دايمًا، مش إنجليزي خام
              try {
                j.message = t('The server is busy. Try again in a moment.');
                return new Response(JSON.stringify(j), { status: res.status, headers: { 'content-type': 'application/json' } });
              } catch (e) { return res; }
            }
            if (!silent) {
              if (!bannerShown) { bannerShown = true; bannerUsers++; }
              showBanner(t('Server is busy right now (shift change time) — retrying automatically ({a}/{b})...', { a: (n + 1), b: maxRetries }));
            }
            var table = silent ? READ_BACKOFF_MS : WRITE_BACKOFF_MS;
            var backoff = table[Math.min(n, table.length - 1)] + Math.floor(Math.random() * 1000);
            return new Promise(function (resolve) {
              setTimeout(function () { resolve(attempt(n + 1)); }, backoff);
            });
          }).catch(function () { return res; });
        });
      }
      function done() { if (bannerShown) { bannerUsers = Math.max(0, bannerUsers - 1); if (!bannerUsers) hideBanner(); } }
      return attempt(0).then(function (res) { done(); return res; }, function (err) { done(); throw err; });
    }

    // d116: دوسة مزدوجة على نفس الأكشن بنفس البيانات وهي لسه
    // شغالة (موافقة/تبديل/حفظ) ترجع نفس النتيجة بدل تنفيذين —
    // التبديل المكرر كان ممكن يرجّع الشيفتات مكانها.
    if (!silent) {
      var key = action + '|' + init.body;
      if (inFlight[key]) return inFlight[key];
      var p = (JITTER_ACTIONS.indexOf(action) >= 0)
        ? new Promise(function (resolve) {
            setTimeout(function () { resolve(send()); }, Math.floor(Math.random() * 500));
          })
        : send();
      inFlight[key] = p;
      var clear = function () { if (inFlight[key] === p) delete inFlight[key]; };
      p.then(clear, clear);
      return p;
    }
    return send();
  };
})();
