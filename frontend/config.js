/**
 * Ground OPS Tracker - central FRONTEND configuration (used from Batch 2 onward).
 * Contains NO secrets. Server-side settings (Settings sheet) always win over these defaults.
 * The selfie Drive folder id is kept in Apps Script Script Properties on purpose and is not needed here.
 */
window.GOPS_CONFIG = Object.freeze({
  APP_NAME: 'Ground OPS Tracker',
  APP_VER: 'd104', // d104: الأدمن يعمل أي طلب لأي كابتن ويعتمده فوراً (زرار «طلب جديد لكابتن» في صفحة الطلبات + كل الأنواع: إجازات/تبديلات/انصراف مبكر/إذن تأخير + سيرفر S46 adminCreateRequest GAS v153) + إصلاح تايمر إخفاء رسالة الخطا الإيتام في delivery4 + إكمال ترجمات أنواع الطلبات الناقصة عربي // d103: بريك الصلاة بقى «صلاة الجمعة» (Friday prayer) بالعربي والإنجليزي + مدة الصلاة من 15 لـ60 دقيقة (سيرفر S40: pray_break_minutes افتراضي 60 وحد أقصى 120 + كتم تنبيه TRACKING_UNAVAILABLE أثناء الصلاة) // d102: تغيير الشيفت/الفرع أثناء الشيفت حتى بعد الحضور (GAS v141 + S39) — رسالة نجاح مميزة لما الكابتن كان شغال + توضيح خطأ الإلغاء/الإنشاء + سطر شرح في صفحة التعيينات // d101: عداد البريك الحي في المراقبة المباشرة — عمود جديد بعد الحالة: عدّاد حي بيعد بالثواني للبريك المفتوح + إجمالي تراكمي للشيفت بيكمل عالتايم المحفوظ من السيرفر (server_time) لما يقفل ويأخد بريك تاني // d100: بقايا جوجل ماب الأخيرة اتشالت نهائيًا — عمود Google Maps (Watch + ✅ شغال عبر اللينك) من المراقبة المباشرة والخريطة والنبضات + كارت «بوابة لينك المتابعة» من الإعدادات (البوابة نفسها اتشالت من الحضور في d99 فالمفتاح بقى ميت) + مفاتيح الترجمة اليتيمة — التتبع الرسمي Traccar Client بس والنبض الحقيقي بيحدّث الموقع تلقائيًا // d99: بوابة Traccar Client قبل تسجيل الدخول (آيفون فقط) + صورتين حقيقيتين لزرار «تتبع مستمر» (Continuous tracking) + زرار تأكيد + إلغاء لينك جوجل ماب نهائيًا (كارت الشاشة الرئيسية + خطوة اللينك في تسجيل الحضور) + d97: ريبورتات مجمّعة لكل كابتن + d96/d95/d94/d93/d92 سابقة
  API_URL: 'https://script.google.com/macros/s/AKfycbySC6sQTg586OX9JTwO2FaLQEdVhkY_c1iWnkadadx9TLE2-tQl1x8Ccu1F48j0JVWj/exec',
  API_URLS: ['https://script.google.com/macros/s/AKfycbySC6sQTg586OX9JTwO2FaLQEdVhkY_c1iWnkadadx9TLE2-tQl1x8Ccu1F48j0JVWj/exec', 'https://script.google.com/macros/s/AKfycbzMsUasyw3Rdgyyo8u_6zO0P0pDXuGj7dMAbM0SV3iCVVlK5DXOm0ytGbTy0WMWIlxx/exec'], // d93: الأساسي + البديل — الاتنين نفس كود v134، لو واحد اتعلّم عليه من شبكة التاني بيتجرب تلقائيًا // Apps Script Web App URL (ends with /exec)
  DEFAULT_TIMEZONE: 'Africa/Cairo',
  DEFAULT_GEOFENCE_RADIUS: 300,      // meters
  DEFAULT_LOCATION_INTERVAL: 5,      // minutes
  DEFAULT_ACCURACY_THRESHOLD: 50,    // meters
  TRACKING_TIMEOUT: 15,              // minutes without a fix => "Tracking unavailable"
  DISABLE_MAP: false,                // true = never load Leaflet/OpenStreetMap tiles (tables still work)
  TRACKING_INTERVAL_OVERRIDE_MS: 0,  // TESTING ONLY - keep 0 in production
  DEFAULT_LOCALE: 'ar',              // العربي هو اللغة الافتراضية (d47) — بيتغير من زرار «عربي / EN» في الهيدر
  RTL_LOCALES: ['ar']
});
