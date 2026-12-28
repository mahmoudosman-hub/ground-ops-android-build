/** القاموس العربي الرئيسي — الإنجليزي هو المفتاح والعربي هو القيمة.
 *  d47: اتبط بالفعل بنظام الترجمة (كان مفصول قبل كده) وبيتحمّل في صفحات الأدمن والموظف.
 *  لو مفتاح مش موجود هنا، بيتعمله merge تلقائي من قاموس admin-translations.js القديم. */
import { registerLang } from '../core/i18n.js';

const AR = {
  // ---------- عام ----------
  'Loading...': 'جاري التحميل...', 'Refresh': 'تحديث', 'Apply': 'تطبيق', 'Cancel': 'إلغاء', 'Close': 'إغلاق',
  'Confirm': 'تأكيد', 'Please confirm': 'تأكيد', 'Copied': 'اتنسخ ✅', 'Copy': 'نسخ', 'Done': 'تم',
  'Nothing to show.': 'مفيش حاجة تظهر.', '{n} records': '{n} سجل', 'Page {p} of {n}': 'صفحة {p} من {n}',
  'Shown once. It is not stored and cannot be retrieved later.': 'بتتعرض مرة واحدة — مش متخزنة ومش هينفع تجيبها تاني.',
  'Select and copy it manually': 'حددها وانسخها بإيدك', 'Admin': 'إدارة', 'Menu': 'القائمة', 'Main navigation': 'القائمة الرئيسية',
  'Page not found': 'الصفحة مش موجودة', 'You do not have permission to open this page.': 'معندكش صلاحية تفتح الصفحة دي.',
  'Sign in': 'تسجيل الدخول', 'Sign out': 'تسجيل الخروج', 'Username': 'اسم المستخدم', 'Password': 'كلمة المرور',
  'Administrator sign in': 'دخول المشرف',
  'Choose a new password': 'اختار كلمة مرور جديدة',
  'You must change your password before using the admin console.': 'لازم تغير كلمة المرور الأول قبل ما تستخدم لوحة الإدارة.',
  'Current (temporary) password': 'كلمة المرور الحالية (المؤقتة)', 'New password': 'كلمة المرور الجديدة', 'Repeat new password': 'أعد كتابة كلمة المرور',
  'At least 8 characters with letters and digits.': '8 حروف على الأقل وفيها حروف وأرقام.',
  'The new passwords do not match.': 'كلمتا المرور مش زي بعض.', 'Change password': 'تغيير كلمة المرور', 'Password changed': 'كلمة المرور اتغيرت ✅',

  // ---------- الموظف ----------
  'Employee ID': 'رقم الموظف', 'Check In': 'تسجيل الحضور', 'Check Out': 'تسجيل الانصراف',
  'Today\'s shift': 'وردية اليوم', 'Assigned branch': 'الفرع المحدد', 'Tracking': 'التتبع', 'Offline': 'غير متصل',

  // ---------- لوحة القيادة + المراقبة المباشرة ----------
  'Dashboard': 'لوحة القيادة', 'Live Monitoring': 'المراقبة المباشرة',
  'Map of active employees': 'خريطة الكباتن الشغالين', 'Map of captains on duty': 'خريطة الكباتن الشغالين',
  'Map unavailable (offline or blocked). The table below is complete.': 'الخريطة مش شغالة دلوقتي (مفيش نت أو محجوبة). الجدول اللي تحت فيه كل البيانات.',
  'Updates automatically every 10 minutes. Press Refresh for the latest data now.': 'بتتحدث لوحدها كل 10 دقايق. دوس «تحديث» عشان تجيب أحدث بيانات دلوقتي.',
  'Tip: the table scrolls sideways - drag the bar under the table (or hold Shift and roll the mouse wheel) to see the rest of the columns.': 'ملحوظة: الجدول بيتحرك يمين وشمال — اسحب الشريط اللي تحت الجدول (أو دوس Shift مع عجلة الماوس) عشان تشوف باقي الأعمدة.',
  'No employees are currently on duty.': 'مفيش كباتن شغالين دلوقتي.',
  'No scheduled employees for the selected filters.': 'مفيش كباتن مجدولين بالفلاتر دي.',
  '"On break" means the captain is allowed to have location off. "Tracking unavailable" means no recent GPS data - it does not mean the employee left the branch.': '«في بريك» معناها الكابتن مسموح له يقفل الموقع وقتها. «التتبع واقف» معناها مفيش بيانات موقع واصلة آخر فترة — مش معناها إنه ساب الفرع.',
  'Pings: the system automatically pings captains whose location is stale (every 15 minutes). "Pings without reply" shows who did not respond, and "Ping now" sends a ping yourself.': 'النبضات: النظام بينادي تلقائياً على أي كابتن موقعه بقى قديم (كل 15 دقيقة)، وعمود «نبضات بدون رد» بيوضح مين ما ردش، وزرار «نبضة فورية» تبعت بيها نداء بنفسك.',
  'End the break of {n}? Location tracking resumes for them.': 'هتقفل بريك {n}؟ التتبع هيرجع يشتغل عنده تاني.',
  'Break ended': 'اتقفل البريك ✅',
  'End break': 'قفل البريك',
  'End the shift of {n}? Their open break ends too, and they can check in again right after.': 'هتقفل شيفت {n} دلوقتي؟ أي بريك مفتوح هيقفل معاه، والكابتن يقدر يفتح شيفت جديد بعدها على طول.',
  'End shift': 'قفل الشيفت',
  'Shift ended': 'اتقفل الشيفت ✅',
  'No open shift for this captain': 'مفيش شيفت مفتوحة للكابتن ده',
  'Open alerts ({n})': 'تنبيهات مفتوحة ({n})', 'Open alerts page': 'افتح صفحة التنبيهات',

  // ---------- أعمدة الجداول ----------
  'Name': 'الاسم', 'Employee': 'الكابتن', 'Branch': 'الفرع', 'Shift': 'الوردية', 'Date': 'التاريخ', 'Status': 'الحالة',
  'Current status': 'الحالة دلوقتي', 'Last GPS update': 'آخر تحديث للموقع', 'Distance from branch': 'المسافة من الفرع',
  'Inside / outside': 'جوه الفرع ولا بره', 'Check-in': 'تسجيل الحضور', 'Check-out': 'تسجيل الانصراف',
  'Check-in time': 'وقت الحضور', 'Check-out time': 'وقت الانصراف',
  'Current location status': 'حالة الموقع دلوقتي', 'Last location update': 'آخر تحديث للموقع', 'Outside duration': 'مدة البره من الفرع',
  'Last location': 'آخر موقع', 'Search (ID or name)': 'بحث (الرقم أو الاسم)', 'Actions': 'إجراءات', 'Details': 'التفاصيل',

  // ---------- النبضات ----------
  'Map & Pings': 'الخريطة والنبضات', 'Pings without reply': 'نبضات بدون رد', 'Last ping': 'آخر نبضة',
  'Ping now': 'نبضة فورية', 'Ping sent': 'اتبعتت النبضة ✅', 'No registered device for this captain': 'مفيش جهاز مسجل للكابتن ده',
  'Show off-duty too': 'إظهار اللي خارج الشيفت كمان',
  'Captains on duty now: {n} of {total}': 'شغالين في الشيفت دلوقتي: {n} من أصل {total}',
  'No captains on duty right now. Tick "Show off-duty too" above to see everyone.': 'مفيش حد شغال في الشيفت دلوقتي. لو عايز تشوف الكل، علّم من فوق على «إظهار اللي خارج الشيفت كمان».',
  'Updates every minute. Green = fresh (20 min), orange = getting old (45 min), red = no location.': 'بتتحدث كل دقيقة. أخضر = موقع حديث (20 دقيقة)، برتقالي = بدأ يقصر، أحمر = مفيش موقع.',
  'Live map of captains on duty (iPhone PWA + Android). The system pings captains whose location is stale every 15 minutes; the counter shows pings without a reply.': 'خريطة حية للكباتن الشغالين (آيفون + أندرويد). النظام بيتبع أي كابتن موقعه قديم كل 15 دقيقة، والعدّاد بيوضح مين ما ردش.',

  // d100: مفاتيح خرائط جوجل (Watch/Watch Live/watchlist) اتشالت نهائيًا مع أعمدة المراقبة — التتبع الرسمي Traccar Client بس

  // ---------- الإشعارات (d48) ----------
  'Notifications': 'الإشعارات', 'Notifications ({n} unread)': 'الإشعارات ({n} غير مقروء)',
  'Mark all as read': 'تحديد الكل كمقروء', 'Mark as read': 'تحديد كمقروء',
  'All notifications marked as read': 'تمام — كل الإشعارات اتقرت ✅',
  'Tap to mark as read': 'دوس هنا عشان يتحدد كمقروء',
  'No notifications.': 'مفيش إشعارات.',

  // ---------- الحالات (Badges) ----------
  'On duty': 'شغال', 'Off': 'مش شغال', 'On break': 'في بريك', 'Break over limit': 'البريك عدى وقته',
  'Inside branch': 'جوه الفرع', 'Outside branch': 'بره الفرع', 'Location unknown': 'مفيش موقع', 'Off the grid': 'مقطوع عن النظام',
  'GPS grace period: for up to 15 minutes after his last GPS update the captain keeps his last known state (green "Inside branch"). Only after a full 15 minutes with no GPS update does he show as "Off the grid".': 'مهلة الـ 15 دقيقة: لحد 15 دقيقة بعد آخر تحديث لوكيشن الكابتن يفضل ظاهر بآخر حالة معروفة (✔ جوه الفرع). وبعد ما تعدي الـ 15 دقيقة كاملة من غير أي تحديث لوكيشن يظهر «مقطوع عن النظام».',
  'Tracking active': 'التتبع شغال', 'Tracking paused': 'التتبع واقف مؤقتاً', 'Tracking unavailable': 'التتبع واقف', 'Tracking off': 'التتبع مقفول',
  'Location permission denied': 'إذن الموقع مرفوض', 'GPS disabled': 'الـ GPS مقفول', 'Background restricted': 'الشغل في الخلفية مقفول',
  'Low accuracy': 'دقة الموقع ضعيفة', 'Possible spoofing': 'شبهة موقع مزيّف', 'Missing check-out': 'لم يسجل الانصراف',
  'Left branch': 'ساب الفرع', 'Returned': 'رجع الفرع', 'Not checked in': 'لم يسجل الحضور',
  'Checked out': 'سجل الانصراف', 'On leave': 'في إجازة', 'Late': 'متأخر', 'On time': 'في المعاد', 'Absent': 'غايب',

  // ---------- S16: تبديل بين كابتنين ----------
  'Swap captains': 'تبديل بين كابتنين', 'Swap': 'بدّل',
  'Captain 1': 'الكابتن الأول', 'Captain 2': 'الكابتن التاني',
  'Pick two different captains.': 'اختار كابتنين مختلفين.',
  'Swap the shifts of {a} and {b} on {d}? Each one gets a notification with the new branch.': 'هتبدل شيفت {a} و {b} يوم {d}؟ كل واحد فيهم هيوصله إشعار بالفرع الجديد.',
  'Swapped ✅ {a} → {ab} and {b} → {bb}. Push delivered to {n} device(s).': 'اتبدل ✅ {a} ← فرع {ab} ، و {b} ← فرع {bb}. الإشعار وصل لـ {n} جهاز.',
  'Swapping... please wait': 'جاري التبديل... استنى لحظة', // d58
  'A new version is available.': 'فيه نسخة جديدة من البرنامج جاهزة.', 'Reload': 'حدّث', // d58
  'No active assignment on that date for {n}.': '{n} مالوش شيفت مسجلة في اليوم ده.',
  'No registered device for: {n}': 'مفيش جهاز مسجل بإشعارات لـ: {n}',
  // d66: رسايل التايمآوت في صفحة استيراد الجدول
  'The server is taking longer than expected. The changes were most likely applied successfully.': 'السيرفر بياخد وقت أطول من المتوقع. التغييرات غالبًا اتنفذت بنجاح.',
  'Reload the page to confirm.': 'حدّث الصفحة للتأكيد.',
  'Taking longer than expected — reload to confirm': 'بياخد وقت أطول من المتوقع — حدّث الصفحة للتأكيد',
  'Active': 'شغال',

  // ---------- S22: التقارير الجديدة + كارت KPI في الإعدادات ----------
  'Captain Daily Summary': 'ملخص الكابتن اليومي', 'KPI Scores': 'درجات الـ KPI',
  'Run report': 'اعرض التقرير', 'Exported {n} rows': 'تم تصدير {n} سجل',
  'No records match these filters.': 'مفيش سجلات مطابقة للفلاتر دي.',
  'Employee is required for "Employee Attendance History". Tracking gaps are limited to 31 days.': 'لازم تختار كابتن عشان تقرير «سجل حضور الكابتن». فجوات التتبع بتتعرض بحد أقصى 31 يوم.',
  'KPI Configuration': 'إعدادات مؤشرات الأداء (KPI)',
  'Choose which metrics count toward the KPI score, their weight (%), the allowed threshold before deductions start, and the deduction per unit above the threshold.': 'اختار المعايير اللي بتحسب في درجة الـ KPI، ووزن كل معيار (%)، والحد المسموح قبل ما الخصم يبدأ، وقيمة الخصم لكل وحدة زيادة عن الحد.',
  'Metric': 'المعيار', 'Weight': 'الوزن', 'Threshold (allowed)': 'الحد المسموح', 'Deduction per unit': 'الخصم لكل وحدة',
  'Save KPI settings': 'حفظ إعدادات الـ KPI', 'KPI settings saved': 'إعدادات الـ KPI اتحفظت ✅',
  'min': 'دقيقة', 'times': 'مرات', 'time': 'مرة',
  'Allowed': 'المسموح', 'Deduct': 'الخصم',
  'Enable the metrics you want, set their weight (%), the allowed amount before deductions start, and the deduction percentage per unit over the threshold.': 'فعّل المعايير اللي عايزها، وحدد وزن كل معيار (%)، والحد المسموح قبل ما الخصم يبدأ، ونسبة الخصم لكل وحدة زيادة عن الحد.',
  // d81: شرح KPI المبسط فوق الكروت وجواها
  'Enable the metrics you want, and set for each:': 'فعّل المعايير اللي عايزها، وحدد لكل واحد:',
  'Importance of this metric in the overall KPI score': 'أهمية هذا المعيار من إجمالي الـ KPI',
  'Number of allowed {u} before deductions start': 'عدد الـ {u} المقبولة قبل ما يبدأ الخصم',
  'Percentage deducted from the KPI score per {u} over the allowed limit': 'نسبة تُخصم من الـ KPI لكل {u} زيادة عن الحد المسموح',
  'The accepted amount before any deduction': 'القدر المسموح به قبل أي خصم',
  'Deduction percentage per unit over the allowed limit': 'نسبة الخصم لكل وحدة زيادة عن الحد المسموح',
  ' — how important this metric is compared to the others (e.g. Late 30% vs Absent 20% means Late matters more)': ' — أهمية المعيار ده بالنسبة لباقي المعايير (مثال: التأخير 30% والغياب 20% يعني التأخير أهم)',
  ' — the normal accepted amount before we start deducting (e.g. one late arrival per month is fine)': ' — الحد الطبيعي المقبول قبل ما نبدأ نخصم (مثال: تأخيرة واحدة في الشهر مقبولة)',
  ' — percentage deducted from the KPI score per unit over the limit (e.g. each extra late arrival = -5%)': ' — نسبة بتتخصم من درجة الكابتن لكل وحدة زيادة عن الحد (مثال: كل تأخيرة زيادة = -5%)',
  // d82: كارت إذن التأخير في الإعدادات
  'Save': 'حفظ', 'Saved ✅': 'تم الحفظ ✅',
  'Value must be between 0 and 120': 'القيمة لازم تكون بين 0 و 120',
  'Minimum time (in minutes) before shift start for the captain to submit a late permission request.': 'الحد الأدنى للوقت (بالدقائق) قبل بداية الشيفت اللي الكابتن يقدر يبعت فيه طلب إذن تأخير.',
  'Allowed time:': 'الوقت المسموح:',
  'minutes before the shift': 'دقيقة قبل الشيفت',
  'Example: 15 means the captain must send the request at least 15 minutes before the shift.': 'مثال: 15 يعني الكابتن لازم يبعت الطلب قبل الشيفت بـ 15 دقيقة على الأقل.',
  // d82: تعديلات تاب الطلبات (ريفرش تلقائي + badge المعلقة)
  'pending': 'قيد الانتظار',
  'All': 'الكل', // d106: بقى الخيار الافتراضي لفلتر حالة الطلبات عند الأدمن
  'Waiting for the other captain': 'مستني الكابتن التاني يوافق', // d106: حالة السواب PENDING_PARTNER بقت ظاهرة افتراضيًا مع فلتر «الكل»
  'Declined by the other captain': 'الكابتن التاني رفض الطلب', // d106
  'This page refreshes automatically every 120 seconds.': 'الصفحة دي بتتحدث تلقائي كل 120 ثانية.', // d108: كان 30 ثانية
  'Settings': 'الإعدادات', 'Save settings': 'حفظ الإعدادات', 'No changes': 'مفيش تغييرات', 'Settings saved': 'الإعدادات اتحفظت ✅',
  'Location log archive': 'أرشيف سجل المواقع', 'Archive now': 'أرشفة دلوقتي',
  'Archive status unavailable.': 'حالة الأرشيف مش متاحة.',
  'Archived {n} rows': 'اتأرشف {n} سجل',
  'Move location logs older than {d} days into monthly archive sheets? Reports keep working.': 'هتنقل سجلات المواقع الأقدم من {d} يوم لأوراق أرشيف شهرية؟ التقارير هتفضل شغالة زي ما هي.',
  'Nothing is deleted by archiving. Deleting old archives happens only if "archive retention months" above is set above 0.': 'مفيش حاجة بتتحذف بالأرشفة. حذف الأرشيف القديم بيحصل بس لو قيمة «archive retention months» اللي فوق معمولة أكبر من 0.',
  '{a} rows in Location_Logs, {b} rows in {c} monthly archive sheet(s): {n}': '{a} سجل في Location_Logs، {b} سجل في {c} ورقة أرشيف شهرية: {n}',

  // ---------- d70: فجوات ترجمة قديمة في تطبيق الكابتن (بانر التثبيت + شاشة تغيير كلمة المرور) ----------
  'For security you must change your temporary password before continuing.': 'لأمان حسابك لازم تغيّر كلمة المرور المؤقتة قبل ما تكمل.',
  'Install app': 'ثبّت التطبيق',
  'Install this app on your phone for quick access.': 'ثبّت التطبيق على موبايلك للوصول السريع.',
  'Sections': 'الأقسام',
  'To install on iPhone: tap the Share button in Safari, then "Add to Home Screen".': 'للتثبيت على الآيفون: دوس زرار المشاركة في Safari وبعدين اختار "Add to Home Screen".',
  'Your Employee ID and password are provided by your administrator.': 'رقم الموظف وكلمة المرور بيوفّرهم لك المدير المسؤول.',

  // ---------- d72: كارت «مؤشرات أدائي» في هوم الكابتن (getMyKpi) ----------
  'My KPI': 'مؤشرات أدائي',
  'Excellent': 'ممتاز',
  'Good': 'جيد',
  'Needs improvement': 'محتاج تحسين',
  '{n} days this month': '{n} يوم في الشهر ده',
  'No KPI data yet this month.': 'مفيش بيانات KPI للشهر ده لسه.',

  // ---------- d73: تاب «📊 إحصائياتي» (delivery32) — KPI + إحصائيات الشهر ----------
  'My Stats': 'إحصائياتي',
  'Attendance days': 'أيام الحضور',
  'Late arrivals': 'مرات التأخير',
  'Break minutes': 'دقائق البريك',
  'Leave balance': 'رصيد الإجازات',
  'days': 'يوم',
  'Stats — {m}': 'الإحصائيات — {m}',
  'No data available right now.': 'مفيش بيانات متاحة دلوقتي.',
  'Not signed in': 'مش مسجل دخول',
  'Something went wrong': 'حدث خطأ',
  'Try again': 'حاول تاني',

  // ---------- d75: سد كل فجوات الترجمة (الكابتن + الأدمن) ----------
  // عام / حالات وعدّادات
  'automatic': 'تلقائي', 'manual': 'يدوي', 'never': 'أبدًا', 'unknown': 'غير معروف',
  'since {t}': 'من {t}', 'location tracking is paused': 'تتبع الموقع واقف مؤقتًا',
  '{n} days from today': '{n} يوم من النهارده', '{n} days left': 'باقي {n} يوم',
  '{r} min left': 'باقي {r} دقيقة', 'You are offline': 'أنت أوفلاين',
  'Invalid input.': 'بيانات غير صحيحة.', 'Something went wrong.': 'حصل خطأ.',

  // هوم الكابتن (home.js)
  '(ends next day)': '(بيخلص تاني يوم)',
  'Employee ID {id}': 'كابتن رقم {id}',
  'No shift is assigned to you today.': 'مفيش وردية مقررة ليك النهارده.',
  'Not checked yet.': 'لسه متسجلش.',
  'Check-in opens at {t}.': 'تسجيل الحضور بيفتح الساعة {t}.',
  'Allow location access in your browser/phone settings.': 'اسمح بالموقع من إعدادات المتصفح/الموبايل.',
  'Background tracking is running (foreground service with a visible notification).': 'التتبع في الخلفية شغال (خدمة بإشعار ظاهر دايمًا).',
  'Browser tracking only works while this app is open on your screen. It cannot track in the background or when the phone is locked.': 'تتبع المتصفح بيشتغل بس والتطبيق مفتوح قدامك — مش بيتتبع في الخلفية ولا والشاشة مقفولة.',
  'Keep screen awake while on duty (uses more battery)': 'خلي الشاشة صاحية وأنت في الشيفت (بيستهلك بطارية أكتر)',
  'Check GPS': 'فحص الـ GPS', 'GPS': 'الـ GPS',
  'Getting location...': 'بنجيب الموقع...',
  'Last location: {t}': 'آخر موقع: {t}',
  'Last sync problem: {e}': 'آخر مشكلة مزامنة: {e}',
  'Restart tracking': 'إعادة تشغيل التتبع',
  'Showing your last saved schedule ({t}). Connect to refresh.': 'ده آخر جدول اتحفظ عندك ({t}). افتح النت عشان يتحدث.',
  '{n} location update(s) waiting to sync.': '{n} تحديث موقع مستنيين يتبعتوا.',
  'Remember me on this device': 'افتكرني على الجهاز ده',

  // مساعدة التتبع (native-help.js)
  'Tracking on this phone': 'التتبع على الموبايل ده',
  'Tracking works while the app is active.': 'التتبع بيشتغل طول ما التطبيق شغال قدامك.',
  'Turn on GPS and try again.': 'شغّل الـ GPS وحاول تاني.',
  'Location permission is blocked. Allow it for this app in the phone settings.': 'إذن الموقع مقفول — اسمح ليه للتطبيق ده من إعدادات الموبايل.',
  'While you are checked in, this app runs a location service with a visible notification. It keeps working when you lock the screen or switch to another app.': 'وأنت مسجل حضور، التطبيق بيشتغل بخدمة موقع بإشعار ظاهر دايمًا، وبتفضل شغالة لو قفلت الشاشة أو فتحت تطبيق تاني.',
  'Without internet the app keeps your location points and uploads them, in order, when the connection returns.': 'من غير نت، التطبيق بيخزن نقط موقعك وبيبعتها بالترتيب لما النت يرجع.',
  'What can still stop tracking': 'إيه اللي ممكن يوقّف التتبع برضه',
  'Permissions we ask for': 'الصلاحيات اللي بنطلبها',
  'Battery settings': 'إعدادات البطارية', 'Location settings': 'إعدادات الموقع',
  'Camera: only for the check-in selfie.': 'الكاميرا: لسيلفي الحضور بس.',
  'Notifications: to show the tracking notification Android requires.': 'الإشعارات: عشان إشعار التتبع المطلوب من أندرويد يظهر.',
  'Status unavailable.': 'الحالة مش متاحة.',
  'Tracking help and battery settings': 'مساعدة التتبع وإعدادات البطارية',

  // الحضور والانصراف (checkin.js)
  'A selfie is required to end your shift.': 'لازم سيلفي عشان تسجل الانصراف.',
  'Accuracy is {a} m but {m} m or better is required. Move to an open area and retry.': 'دقة الموقع {a} متر والمطلوب {m} متر أو أحسن — روح مكان مفتوح وحاول تاني.',
  'Camera permission denied. Allow camera access for this app in your browser/phone settings, then tap Retry.': 'إذن الكاميرا مرفوض — اسمح بالكاميرا للتطبيق من إعدادات المتصفح/الموبايل وبعدين دوس إعادة المحاولة.',
  'Camera preview': 'معاينة الكاميرا', 'Camera problem': 'مشكلة كاميرا',
  'Check in now': 'سجل حضور دلوقتي', 'Check out now': 'سجل انصراف دلوقتي',
  'Check-in failed': 'تسجيل الحضور فشل', 'Check-out failed': 'تسجيل الانصراف فشل',
  'Check-out requires you to be at the branch.': 'تسجيل الانصراف لازم تكون في الفرع.',
  'Checked in - late by {n} minutes': 'اتسجل حضور — متأخر {n} دقيقة',
  'Checked in - on time': 'اتسجل حضور — في المعاد',
  'Checking in...': 'بنسجل الحضور...', 'Checking out...': 'بنسجل الانصراف...',
  'Continue to selfie': 'كمّل للسيلفي',
  'Distance from branch: {d} m': 'المسافة من الفرع: {d} متر',
  'Early check-out: {n} minutes before shift end.': 'انصراف مبكر: {n} دقيقة قبل نهاية الشيفت.',
  'End your shift now?': 'تقفل شيفتك دلوقتي؟',
  'Getting your location...': 'بنجيب موقعك...',
  'GPS accuracy is too low': 'دقة الـ GPS ضعيفة أوي',
  'Not checked out': 'لسه مسجلش الانصراف',
  'Nothing was recorded. Check-in is only confirmed when the server receives it. Connect to the internet and try again.': 'مفيش حاجة اتسجلت — تسجيل الحضور مبيتأكدش غير لما السيرفر يستلمه. افتح النت وحاول تاني.',
  'Nothing was recorded. Check-out is only confirmed when the server receives it.': 'مفيش حاجة اتسجلت — تسجيل الانصراف مبيتأكدش غير لما السيرفر يستلمه.',
  'Retake': 'صوّر تاني', 'Take photo': 'صوّر',
  'Selfie problem': 'مشكلة سيلفي', 'Selfie required': 'السيلفي مطلوب',
  'Take a clear selfie. It is stored privately for your supervisor.': 'صوّر سيلفي واضح — بتتخزن بشكل خاص لمشرفك.',
  'Use camera app instead': 'استخدم كاميرا الموبايل بدلها',
  'Use my current location': 'استخدم موقعي الحالي',
  'You are inside the branch area.': 'أنت جوه نطاق الفرع.',
  'You are offline. Check-in needs a connection.': 'أنت أوفلاين — تسجيل الحضور محتاج نت.',
  'You are offline. Check-out needs a connection.': 'أنت أوفلاين — تسجيل الانصراف محتاج نت.',
  'You are outside the assigned branch.': 'أنت بره الفرع المحدد.',
  'You are {d} m from the branch (limit {r} m). Your supervisor will see this.': 'أنت على بعد {d} متر من الفرع (الحد {r} متر) — مشرفك هيشوف ده.',
  'Your selfie': 'سيلفي بتاعك',
  'Your shift has ended.': 'شيفتك خلصت.',
  'Your shift is complete. Thank you!': 'شيفتك اتقفلت بالكامل — شكرًا ليك!',
  '{m} Nothing was recorded. Please try again.': '{m} مفيش حاجة اتسجلت — حاول تاني.',
  '{d} m from branch (limit {r} m), accuracy {a} m': '{d} متر من الفرع (الحد {r} متر)، الدقة {a} متر',
  'You are about to check out before your shift ends. Are you sure?': 'أنت على وشك تسجيل الانصراف قبل نهاية الشيفت. هل أنت متأكد؟',

  // البريك (breaks.js)
  'Break': 'بريك', 'Break problem': 'مشكلة بريك', 'Break started': 'البريك بدأ',
  'Ending break...': 'بنقفل البريك...', 'Location problem': 'مشكلة موقع',
  'Location tracking is paused. {r} min left.': 'التتبع واقف مؤقتًا — باقي {r} دقيقة.',
  'Location tracking resumes. {r} min of break left.': 'التتبع هيرجع يشتغل — باقي {r} دقيقة بريك.',
  'Not done': 'مش معمول', 'Start break': 'ابدأ البريك', 'Starting break...': 'بنبدأ البريك...',
  'Are you sure you want to start your break now? Tracking pauses and {r} min start counting from your confirmation.': 'هل أنت متأكد إنك عايز تبدأ بريك دلوقتي؟ التتبع هيتوقف مؤقتًا و{r} دقيقة هتبدأ تعد من لحظة تأكيدك.', // d109: تأكيد قبل تسجيل البريك (دوسات بالغلط)
  'Yes, start my break': 'أيوه، ابدأ البريك', // d109
  'Starting or ending a break needs a connection. Nothing was changed.': 'بدء أو قفل البريك محتاج نت — مفيش حاجة اتغيرت.',
  'Used {u} of {a} min this shift. You can split the break into several parts.': 'استخدمت {u} من {a} دقيقة في الشيفت ده — تقدر تقسم البريك على كذا مرة.',
  'You have used all your break time for this shift.': 'خلّصت وقت البريك بتاع الشيفت ده.',
  'You must be at the branch to end your break.': 'لازم تكون في الفرع عشان تقفل البريك.',
  'You must be at the branch to start a break. Location tracking pauses during the break.': 'لازم تكون في الفرع عشان تبدأ بريك — التتبع بيقف وقت البريك.',
  'You must be at the branch to start your break.': 'لازم تكون في الفرع عشان تبدأ بريكك.',
  'Your break time is over by {n} min. Please end your break now.': 'وقت بريكك عدّى بـ {n} دقيقة — اقفل البريك دلوقتي.',

  // طلبات الكابتن (requests.js)
  'Add proof and send': 'ضيف الإثبات وابعت',
  'Admin: {n}': 'الأدمن: {n}',
  'Agree': 'أوافق',
  'Annual leave balance {y}': 'رصيد الإجازات السنوية {y}',
  'At most 5 files.': '5 ملفات كحد أقصى.',
  'Attach at least one proof file (medical report).': 'ارفع ملف إثبات واحد على الأقل (تقرير طبي).',
  'Cancel request': 'إلغاء الطلب',
  'Casual leave (deducted from annual)': 'إجازة اعتيادية (بتتحسم من الرصيد السنوي)',
  'Choose the other captain first.': 'اختار الكابتن التاني الأول.',
  'Colleague: {n}': 'الزميل: {n}',
  'Day off': 'يوم راحة', 'day off': 'يوم راحة',
  'Decline': 'رفض', 'Decline swap': 'رفض التبديل',
  'If the admin approves, your shift ends at this time. If not, your shift stays as it is.': 'لو الأدمن وافق، شيفتك هتقفل في الوقت ده — لو لأ، تفضل زي ما هي.',
  'Leave': 'إجازة',
  'My requests': 'طلباتي',
  'My schedule - next 14 days': 'جدولي — 14 يوم جايين',
  'New request': 'طلب جديد',
  'No colleague found.': 'مفيش زميل بالاسم ده.',
  'Nobody selected yet.': 'محدش مختار لسه.',
  'Proof (medical report)': 'الإثبات (تقرير طبي)',
  'Request cancelled': 'الطلب اتلغى',
  'Request leave': 'طلب إجازة',
  'Request sent to the admin': 'الطلب اتبعت للأدمن',
  'Request sent to the other captain': 'الطلب اتبعت للكابتن التاني',
  'Selected: {n}': 'المختار: {n}',
  'Send': 'إرسال', 'Send request': 'ابعت الطلب', 'Sending the request...': 'بنبعت الطلب...',
  'Sick leave request sent to the admin': 'طلب الإجازة المرضية اتبعت للأدمن',
  'Swap days off': 'تبديل أيام الراحة', 'Swap declined': 'التبديل اترفض', 'Swap shift': 'تبديل وردية',
  'The other captain': 'الكابتن التاني',
  'The other captain is off on your first date and works on your second date, and takes your working day while you take theirs.': 'الكابتن التاني واقف في يومك الأول وشغال في يومك التاني — هو ياخد يوم شغلك وأنت تاخد يومه.',
  'This PDF is larger than 1 MB. Take photos of its pages instead.': 'الـ PDF ده أكبر من 1 ميجا — صوّر صفحاته بالكاميرا بدلها.',
  'This file could not be read.': 'المعذرة، الملف ده مش قادرين نقراه.',
  'Type part of the colleague name': 'اكتب جزء من اسم الزميل',
  'Up to 5 photos or PDF files (PDF up to 1 MB). The admin will review them.': 'لحد 5 صور أو PDF (الـ PDF لحد 1 ميجا) — الأدمن هيراجعها.',
  'Uploading file {i} of {n}...': 'برفع ملف {i} من {n}...',
  'You agreed. Now the admin decides.': 'أنت وافقت — دلوقتي القرار عند الأدمن.',
  'You and the other captain both work on this date with different shifts. After you send it, the other captain must agree, then the admin must approve.': 'أنت والكابتن التاني شغالين نفس اليوم بورديات مختلفة — بعد ما تبعت، الكابتن التاني يوافق الأول وبعدين الأدمن يصادق.',
  'You have no requests yet.': 'مفيش عندك طلبات لسه.',
  'You do not have permission to view this section.': 'معندكش صلاحية تشوف القسم ده.',
  'You do not have permission to open the files.': 'معندكش صلاحية تفتح الملفات.',
  'A day you are off now (you will work)': 'يوم أنت واقفه دلوقتي (هتشغل فيه)',
  'A day you work now (you will be off)': 'يوم أنت شغال فيه دلوقتي (هيكون راحة)',
  'Date of the shifts to swap': 'تاريخ الورديات اللي هتتبدل',
  'I will leave at': 'هنزل الساعة',
  'Checking your current shift...': 'بشوف الشيفت الحالي...',
  'If the running shift started yesterday, choose yesterday as the date.': 'لو الشيفت اللي انت شغاله بدأ امبارك، اختار امبارك في التاريخ.',
  'Date set to the running shift day ({d}).': 'التاريخ اتظبط تلقائي على يوم الشيفت الشغال ({d}).',
  'Running shift: {d} · from {s} to {e}': 'الشيفت الشغال: {d} · من {s} لـ {e}',
  'The request must be at least 15 minutes before the shift end.': 'الطلب لازم يكون قبل نهاية الشيفت بـ 15 دقيقة على الأقل.',
  'Reason (optional)': 'السبب (اختياري)',
  'Note (optional)': 'ملاحظة (اختياري)',
  'Reason': 'السبب',
  'Photo (optional)': 'صورة (اختياري)',
  'Sending...': 'بنبعت...',
  'Failed': 'فشل',
  'Traffic, family, doctor, ...': 'زحمة، عيلة، دكتور، ...',
  'Pick a date.': 'اختار التاريخ.',
  'Pick an hour.': 'اختار الساعة.',
  'Write a reason.': 'اكتب السبب.',
  '⏰ Late permission': '⏰ إذن تأخير',
  'Late permission': 'إذن تأخير',
  'Ask the admin for permission to arrive later than your shift start.': 'اطلب من الأدمن إذن إنك توصل بعد معاد بداية الشيفت.',
  'I will arrive at': 'هوصل الساعة',
  'Time: {t}': 'الوقت: {t}',
  'Late permission request sent ✅': 'طلب إذن تأخير الحضور اتبعت ✅',

  // d100: كارت مشاركة الموقع (d55) ومفاتيحه اتشالت نهائيًا — التتبع الرسمي Traccar Client بس
  // رد النبضة (ping-response.js)
  'Sign in first so we can verify your location': 'سجل دخولك الأول عشان نقدر نأكد موقعك',
  'This device does not support location': 'الجهاز ده مش بيدعم تحديد الموقع',
  'Could not get your location — make sure GPS is on and try again': 'معرفناش نحدد موقعك — اتأكد إن الـ GPS شغال وحاول تاني',
  'Server settings missing — try again': 'إعداد السيرفر ناقص — حاول تاني',
  '✅ Your location was sent — all good': '✅ تم إرسال موقعك — تمام',
  'No active shift right now — we do not need your location': 'مفيش شيفت شغال دلوقتي — مش محتاجين موقعك',
  'Location was not sent: {m}': 'مبعتش الموقع: {m}',
  'Location was not sent — try again': 'مبعتش الموقع — حاول تاني',
  'No internet — open the app again when the network is back': 'مفيش إنترنت — افتح التطبيق تاني لما الشبكة ترجع',

  // صلاة الجمعة (pray26.js)
  'Friday prayer': 'صلاة الجمعة',
  'Stop 🤲 {t}': 'إيقاف 🤲 {t}',
  'Done ✅': 'تم ✅',
  'Sure? Tap again': 'متأكد؟ دوس تاني',
  'Stop the break?': 'متأكد من الإيقاف؟',
  'You must Check In first': 'لازم تسجل حضور الأول',
  'Something went wrong — try again': 'حصلت مشكلة — حاول تاني',

  // بانرات إعادة المحاولة (delivery9 / delivery36)
  'Slow connection - retrying ({a}/{b})...': 'الاتصال بطيء - إعادة المحاولة ({a}/{b})...',
  'Server is busy right now (shift change time) — retrying automatically ({a}/{b})...': 'السيرفر فيه زحمة دلوقتي (وقت تغيير الشيفتات) — بنحاول تاني تلقائي ({a}/{b})...',
  'The server is busy. Try again in a moment.': 'السيرفر فيه زحمة دلوقتي — دوس إعادة محاولة كمان شوية، العملية ما اتسجلتش لسه.',

  // لوحة إشعارات الأدمن (delivery31.js)
  '📢 Send notification': '📢 إرسال إشعار',
  'Session ended, please sign in again.': 'انتهت الجلسة، يرجى تسجيل الدخول مرة أخرى.',
  'Loading the list...': 'جاري جلب القائمة...',
  '-- Select captain --': '-- اختر الكابتن --',
  '-- Select branch --': '-- اختر الفرع --',
  '📢 Send custom notification': '📢 إرسال إشعار مخصص',
  'Recipient:': 'المرسل إليه:',
  '👥 All captains': '👥 كل الكباتن',
  '🏢 Specific branch': '🏢 فرع معين',
  '👤 Specific captain': '👤 كابتن معين',
  'Choose branch:': 'اختر الفرع:',
  'Choose captain:': 'اختر الكابتن:',
  'Notification type (template):': 'نوع الإشعار (Template):',
  'App update (link)': 'تحديث التطبيق (رابط)',
  'Missed selfie check': 'فاتك سيلفي تشيك',
  'Long break': 'بريك طويل',
  'Custom message': 'رسالة مخصصة',
  'Message title:': 'عنوان الرسالة:',
  'Write the title here...': 'اكتب العنوان هنا...',
  'Message body:': 'نص الرسالة:',
  'Write the message body here...': 'اكتب نص الرسالة هنا...',
  'Link (optional - for the update):': 'رابط (اختياري - للتحديث):',
  'Send notification': 'إرسال الإشعار',
  'New app update': 'تحديث جديد للتطبيق',
  'Please update the app now to get the latest features.': 'يرجى تحديث التطبيق الآن للحصول على آخر الميزات.',
  '📸 You missed a selfie check': '📸 لقد فاتك سيلفي تشيك',
  'Please open the app and take a selfie now.': 'يرجى فتح التطبيق والتقاط صورة سيلفي الآن.',
  '☕ Long break': '☕ بريك طويل',
  'You exceeded the allowed break time. Please return to work.': 'لقد تجاوزت مدة البريك المسموح بها. يرجى العودة للعمل.',
  'Please write a title and a message body.': 'يرجى كتابة عنوان ونص الرسالة.',
  '✅ Sent successfully to {n} devices!': '✅ تم الإرسال بنجاح لـ {n} جهاز!',
  'Server connection error.': 'خطأ في الاتصال بالسيرفر.',
  'Failed to load the list': 'فشل جلب القائمة',

  // التنبيهات (alerts.js)
  'Acknowledge all open': 'اعتماد كل المفتوحة',
  'Acknowledge every open alert?': 'تعتمد كل التنبيهات المفتوحة؟',
  'Acknowledged': 'اتعتمدت',
  'Alerts are created when employees are late or absent, leave or return to the branch, lose tracking, or report a possible fake location. Repeats are suppressed by a cooldown (see Settings).': 'التنبيهات بتتعمل لما الكباتن يتأخروا أو يغيبوا، يسيبوا الفرع أو يرجعوا له، التتبع يقع، أو يظهر شبهة موقع مزيّف — والتكرار بيتمنع بفترة تهدئة (شوف الإعدادات).',
  'No alerts in this range.': 'مفيش تنبيهات في المدى ده.',
  'Open': 'مفتوحة',
  '{n} alert(s) acknowledged': '{n} تنبيه اتعملها اعتماد',
  '{n} open alert(s) in total.': 'إجمالي {n} تنبيه مفتوح.',

  // التعيينات (assignments.js)
  'Assigned {n} day(s)': 'اتعين {n} يوم',
  'Cancel the assignment of {n} on {d}?': 'تلغي تعيين {n} يوم {d}؟',
  'Change assignment': 'تغيير التعيين',
  'Daily Assignments': 'تعيينات اليوم',
  "Each employee is assigned a shift and branch per date. The geofence for a day always uses that day\'s branch.": 'كل كابتن ليه وردية وفرع لكل يوم — والسياج الجغرافي بيستخدم فرع نفس اليوم دايمًا.',
  'Select branch...': 'اختار الفرع...', 'Select employee...': 'اختار الكابتن...', 'Select shift...': 'اختار الوردية...',
  'The end date is before the start date.': 'تاريخ النهاية قبل تاريخ البداية.',
  'Swapped ✅ {a} → {ab} and {b} → {bb}. Push delivered to {n} device(s).': 'اتبدل ✅ {a} ← فرع {ab}، و {b} ← فرع {bb}. الإشعار وصل لـ {n} جهاز.',

  // الفروع (branches.js)
  'Click the map to set the branch location, or type the coordinates.': 'دوس على الخريطة لتحديد موقع الفرع، أو اكتب الإحداثيات.',
  'Deactivate branch {n}?': 'توقف فرع {n}؟',
  'Edit branch': 'تعديل فرع',
  'Map unavailable - enter latitude and longitude manually.': 'الخريطة مش متاحة — اكتب خط العرض والطول يدويًا.',

  // المديرين (admins.js)
  '(you)': '(أنت)',
  'Administrator created': 'اتعمل مدير جديد',
  'Deactivate administrator {u}? Their sessions end immediately.': 'توقف المدير {u}؟ جلساته هتقفل فورًا.',
  'Deactivated': 'اتوقف',
  'Edit administrator': 'تعديل مدير',
  'Password reset': 'كلمة المرور اتجددت',
  'Reactivated': 'اتعاد تنشيطه',
  'Reset the password of {u}? Their sessions end.': 'تجدد كلمة مرور {u}؟ جلساته هتقفل.',
  'Revoke sessions': 'قفل كل الجلسات',
  'Sessions revoked': 'كل الجلسات اتقفلت',
  'Sign {u} out everywhere?': 'تسجل خروج {u} من كل الأجهزة؟',
  'Temporary password for {u}:': 'كلمة المرور المؤقتة لـ {u}:',
  'Active sessions': 'الجلسات النشطة',
  'Display name': 'الاسم المعروض',
  'Initial password (optional)': 'كلمة المرور المبدئية (اختياري)',
  'Leave empty to generate a temporary password.': 'سيبها فاضية عشان يتعمل كلمة مرور مؤقتة تلقائي.',
  'User ID': 'رقم المستخدم', 'User': 'المستخدم',
  '{n} active administrator(s). The last active administrator cannot be deactivated or demoted.': '{n} مدير نشط — آخر مدير نشط مش ممكن يتوقف أو يتخفض.',

  // ---------- البروفايلات (d105 — profiles.js + شريط الهيدر) ----------
  'Profiles': 'البروفايلات',
  'Profile': 'البروفايل',
  'Inside profile': 'داخل بروفايل',
  'Add profile': 'إضافة بروفايل',
  'Enter profile': 'دخول البروفايل',
  'Exit profile': 'خروج من البروفايل',
  '(you are inside)': '(أنت جواه)',
  'Add administrator here': 'إضافة أدمن هنا',
  'Bind administrator to profile': 'ربط حساب أدمن ببروفايل',
  'Administrator bound to profile': 'الحساب اتربط بالبروفايل ✅',
  'Add administrator to {p}': 'إضافة أدمن لبروفايل {p}',
  'Captains / Marts / Admins': 'الكباتن / المارتات / الأدمنز',
  'Created': 'تاريخ الإنشاء',
  'ID': 'المعرّف',
  'Notes': 'ملاحظات',
  'Optional': 'اختياري',
  'no profile': 'بدون بروفايل',
  'inactive': 'موقوف',
  'Profile name': 'اسم البروفايل',
  'Profile created': 'البروفايل اتصنع ✅',
  'Profile status changed': 'حالة البروفايل اتغيرت ✅',
  'You are now inside profile {p}.': 'أنت دلوقتي جوه بروفايل {p}.',
  'You are inside profile {p}. All screens show only its data — use «Exit profile» to see everything again.': 'أنت جوه بروفايل {p}. كل الشاشات بتعرض بياناته فقط — دوس «خروج من البروفايل» عشان تشوف كل حاجة تاني.',
  '{n} profile(s). Enter a profile to make every screen show only its data; without entering you see all profiles (read-only overview).': '{n} بروفايل — ادخل بروفايل عشان كل الشاشات تعرض بياناته فقط؛ من غير دخول بتشوف كل البروفايلات (نظرة قراءة فقط).',
  'Unique across the whole system. The new profile starts empty: its admin adds their own marts, captains and settings.': 'الاسم لازم يكون فريد في النظام كله. البروفايل الجديد بيبدأ فاضي: أدمنه بيضيف مارتاته وكباتنه وإعداداته بنفسه.',
  'The administrator will only see this profile data. Use it to fix a wrong initial binding.': 'الحساب ده هيشوف بيانات البروفايل ده فقط — استخدمه لتصحيح ربط بداية غلط.',
  'Deactivate profile {p}? Its administrator will be locked out immediately.': 'توقف بروفايل {p}؟ أدمنه هيتقفل خروج فورًا.',
  'Reactivate profile {p}?': 'إعادة تنشيط بروفايل {p}؟',

  // الموظفين (employees.js)
  '(none)': '(مفيش)',
  'Deactivate {n}? History is kept; they can no longer sign in.': 'توقف {n}؟ السجل هيفضل محفوظ، بس مش هيعرف يسجل دخول تاني.',
  'Edit employee': 'تعديل كابتن',
  'Employee created': 'اتعمل كابتن جديد',
  'Last login': 'آخر دخول',
  'Reset the password of {n}? Their sessions will end.': 'تجدد كلمة مرور {n}؟ جلساته هتقفل.',
  'Saved': 'اتحفظ',
  'Temporary password for {n} ({id}):': 'كلمة المرور المؤقتة لـ {n} ({id}):',
  'Temporary password for {n}:': 'كلمة المرور المؤقتة لـ {n}:',
  'Default branch': 'الفرع الأساسي', 'Default shift': 'الوردية الأساسية',
  '3-20 letters, digits, _ or -': 'من 3 لـ 20 حرف/رقم أو _ أو -',
  'a-z 0-9 . _ -': 'أحرف إنجليزية صغيرة وأرقام ونقط و _ و -',

  // ملف الكابتن (employee-detail.js)
  'Adds or removes days for the current year only (for example +3 for a new hire, -2 for leave taken before the system). Use a negative number to remove days.': 'بيضيف أو بيخصم أيام للسنة الحالية بس (مثلاً +3 لموظف جديد، -2 لإجازة اتاخدت قبل النظام) — استخدم رقم سالب للخصم.',
  'Adjust annual leave balance': 'تعديل رصيد الإجازات السنوية',
  'Adjust balance': 'تعديل الرصيد',
  'Annual leave {y}: {e} per year (adjustment {a}), used {u}, pending {p}, left {r}.': 'الإجازات السنوية {y}: {e} في السنة (تعديل {a})، مستخدم {u}، منتظر {p}، باقي {r}.',
  'Balance updated': 'الرصيد اتحدث',
  'Check-in location': 'موقع تسجيل الحضور',
  'Current/last location: {la}, {lo} at {t}': 'آخر موقع: {la}، {lo} الساعة {t}',
  'Early check-out': 'انصراف مبكر',
  'No absences.': 'مفيش غياب.',
  'No activity recorded on this date.': 'مفيش نشاط مسجل في اليوم ده.',
  'No breaks on this date.': 'مفيش بريكات في اليوم ده.',
  'No check-in on this date.': 'مفيش تسجيل حضور في اليوم ده.',
  'No employee selected.': 'مفيش كابتن مختار.',
  'No geofence events.': 'مفيش أحداث دخول/خروج من الفرع.',
  'No late arrivals.': 'مفيش تأخير.',
  'No leave recorded.': 'مفيش إجازات مسجلة.',
  'No shift assigned on this date.': 'مفيش وردية معينة في اليوم ده.',
  'Selfie': 'سيلفي',
  'Adjustment (days, -60 to 60)': 'التعديل (أيام، من -60 لـ 60)',
  'Distance (m)': 'المسافة (متر)',
  'Radius (m)': 'النطاق (متر)',

  // السجلات (records.js)
  'Add leave': 'إضافة إجازة',
  'Cancel leave': 'إلغاء الإجازة',
  'Cancel this leave?': 'تلغي الإجازة دي؟',
  'Check-in selfie': 'سيلفي الحضور',
  'Check-out selfie': 'سيلفي الانصراف',
  'Map unavailable. The table is complete.': 'الخريطة مش متاحة — الجدول فيه كل البيانات.',
  'Read-only. Entries cannot be edited or deleted through the application.': 'قراءة فقط — السجلات مش بتتعدل ولا تتحذف من التطبيق.',
  'Select an employee and a date.': 'اختار كابتن وتاريخ.',
  'View check-out': 'عرض الانصراف',
  'View check-out selfie': 'عرض سيلفي الانصراف',
  'View selfie': 'عرض السيلفي',
  'Accuracy (m)': 'الدقة (متر)',
  'Action': 'الإجراء',
  'Action (e.g. CREATE_BRANCH)': 'الإجراء (مثلاً CREATE_BRANCH)',
  'Check-in distance': 'مسافة الحضور',
  'Early out': 'انصراف مبكر',
  'Ended by': 'اتقفل بواسطة',
  'Event': 'الحدث', 'Grace (min)': 'السماحية (دقيقة)', 'Grace period (minutes)': 'فترة السماح (دقايق)',
  'Inside': 'جوه', 'Outside': 'بره', 'Late (min)': 'التأخير (دقايق)',
  'Minutes': 'دقايق', 'Name / text': 'الاسم / النص', 'Over allowance': 'عدّى الحد المسموح',
  'Problem': 'المشكلة', 'Report': 'التقرير', 'Sent': 'اتبعت', 'Source': 'المصدر',
  'State': 'الحالة', 'Target': 'الهدف', 'Time outside': 'وقت البره',

  // طلبات الأدمن (admin requests.js)
  '(opening is recorded in the audit log)': '(الفتح بيتسجل في سجل التدقيق)',
  'Admin note: {n}': 'ملاحظة الأدمن: {n}',
  'All rules are still satisfied.': 'كل القواعد لسه متحققة.',
  'Approval is possible after the other captain agrees.': 'الموافقة ممكن بعد ما الكابتن التاني يوافق الأول.',
  'Balance {y}: {e} per year, used {u}, other pending {p}, left {r}.': 'الرصيد {y}: {e} في السنة، مستخدم {u}، طلبات تانية منتظرة {p}، باقي {r}.',
  'Captain note: {n}': 'ملاحظة الكابتن: {n}',
  'Colleague note: {n}': 'ملاحظة الزميل: {n}',
  'Days to approve': 'أيام للموافقة',
  'Download the PDF': 'تحميل الـ PDF',
  'Note for the captain (optional)': 'ملاحظة للكابتن (اختياري)',
  'No requests match.': 'مفيش طلبات مطابقة.',
  'Proof file': 'ملف الإثبات',
  'Proof files ({n})': 'ملفات الإثبات ({n})',
  'Request': 'الطلب',
  'Request rejected': 'الطلب اترفض',
  'Review': 'مراجعة',
  'Select at least one day.': 'اختار يوم واحد على الأقل.',
  'Swaps, leave, sick leave (with proof files) and early leave asked for by captains. Your approval is what changes the schedule; it overrides the Google roster for those days.': 'تبديلات وإجازات وإجازات مرضية (بملفات إثبات) وانصراف مبكر طلبتها الكباتن — موافقتك هي اللي بتغير الجدول وبتلغي جدول جوجل في الأيام دي.',
  '{n} request(s) waiting for your decision.': '{n} طلب مستنيين قرارك.',
  'early leave': 'انصراف مبكر',
  'request pending': 'طلب منتظر',
  '{e} per year · used {u} · waiting for approval {p}. Casual leave is taken from the same balance. At most {w} leave days per week.': '{e} في السنة · مستخدم {u} · منتظر موافقة {p}. الإجازة الاعتيادية بتتحسم من نفس الرصيد — أقصى {w} يوم إجازة في الأسبوع.',

  // استيراد الجدول (schedule-import.js)
  'Applied': 'اتنفذ',
  'Applied. The assignments are now in the dashboard.': 'اتنفذ — التعيينات دلوقتي في لوحة القيادة.',
  'Apply {n} change(s) from the roster to the assignments?': 'تنفذ {n} تغيير من الجدول الأسبوعي على التعيينات؟',
  'Changes ({n})': 'التغييرات ({n})',
  'Connected': 'متصل',
  'Daily automatic check': 'فحص تلقائي يومي',
  'Held': 'محجوزة',
  'Held: this is a large change. Nothing was applied.': 'محجوزة — ده تغيير كبير، مفيش حاجة اتنفذت.',
  'Last run': 'آخر تشغيل',
  'Looks ahead': 'بيشوف الأيام الجاية',
  'Needs your attention ({n})': 'محتاجة انتباهك ({n})',
  'Nothing to change: the system already matches the roster.': 'مفيش حاجة تتغير — النظام مطابق للجدول بالفعل.',
  'Preview': 'معاينة',
  'Preview only - nothing has been changed yet. Window: {a} to {b}.': 'معاينة بس — مفيش حاجة اتغيرت لسه. النطاق: {a} لـ {b}.',
  'Reads the weekly roster sheet (read-only) and creates the daily assignments. Days that already have attendance, assignments you made by hand, and past days are never changed.': 'بيقرأ شيت الجدول الأسبوعي (قراءة فقط) وبيعمل منه تعيينات اليوم — الأيام اللي فيها حضور بالفعل، والتعيينات اللي عملتها بإيدك، والأيام اللي فاتت عمرها ما بتتغير.',
  'Roster sheet': 'شيت الجدول الأسبوعي',
  'Tab': 'التاب',
  'Captain': 'الكابتن', 'Cell': 'الخلية', 'Detail': 'التفاصيل',
  'These cells were NOT imported. Fix the name/branch spelling (or add an alias in Settings) and run again.': 'الخلايا دي ما اتستوردتش — صحح اسم الكابتن/الفرع (أو ضيف اسم بديل في الإعدادات) وشغّل تاني.',
  '{a} new, {b} changed, {c} removed, {d} issues': '{a} جديد، {b} متغير، {c} متشال، {d} مشاكل',

  // الورديات (shifts.js) + الإعدادات (settings.js)
  '(next day)': '(اليوم التاني)',
  'Edit shift': 'تعديل وردية',
  'An end time earlier than the start means the shift ends the next day (e.g. 18:00-03:00).': 'لو وقت النهاية قبل البداية، يبقى الشيفت بيخلص اليوم التاني (مثلاً 18:00-03:00).',
  'Name (Morning, Evening, Night, Custom...)': 'الاسم (صباحية، مسائية، ليلية، مخصصة...)',
  'Archive location logs older than (days)': 'أرشفة سجلات المواقع الأقدم من (أيام)',

  // ---------- d75ب: بقايا الجرد النهائي ----------
  'Files': 'الملفات',
  'Geofence radius (meters)': 'نطاق السياج الجغرافي (متر)',
  'No assignments in this range.': 'مفيش تعيينات في المدى ده.',
  'Only photos and PDF files can be attached.': 'ممكن ترفع صور أو ملفات PDF بس.',
  'To date (same day if empty)': 'لحد تاريخ (نفس اليوم لو فاضي)',
  'You are offline. Ending a break needs a connection.': 'أنت أوفلاين — قفل البريك محتاج نت.',
  'You are offline. Starting a break needs a connection.': 'أنت أوفلاين — بدء البريك محتاج نت.',

  // ---------- d77: تحكم إظهار/إخفاء السايدبار ----------
  'Close menu': 'قفل القائمة',

  // ---------- d79: تسريبات لغوية في ابليكشن الكابتن — تابات + شارات + KPI ----------
  'Home': 'الرئيسية', 'My schedule': 'جدولي', 'Requests': 'الطلبات',
  'Online': 'متصل', 'minutes': 'دقائق', 'No notifications': 'لا توجد إشعارات',
  'Absence': 'الغياب', 'Early leave': 'الانصراف المبكر', 'Forgot checkout': 'نسيان تسجيل الانصراف',
  'Break overtime (minutes)': 'تجاوز وقت البريك (دقائق)', 'Branch exits': 'عدد مرات الخروج من الفروع',
  'GPS stale (minutes)': 'GPS دقائق بدون تحديث',

  // ---------- d83: tooltip إصدار التطبيق ----------
  'App version': 'إصدار التطبيق',

  // ---------- d84: الحزمة الأربعة (S29) — مفاتيح بوابة لينك جوجل ماب اتشالت نهائيًا (d100) ----------
  'Reset attendance marks': 'تصفير علامات الحضور',
  'Late arrival': 'التأخير',
  'Early check-out': 'الخروج المبكر',
  'Early leave (approved)': 'إيرلى ليف معتمد',
  'Notes / flags': 'الملاحظات والأعلام',
  'Reset selected': 'تصفير المختار',
  'Reset': 'تصفير',
  'Choose what to clear for this attendance record. Reports update immediately.': 'اختار اللي عايز تمسحه من سجل الحضور ده — التقارير بتتحدث فورًا.',
  'Attendance updated': 'سجل الحضور اتحدث ✅',
  'Manual check-in': 'تسجيل حضور يدوي',
  'Register check-in': 'تسجيل الحضور',
  'Creates an attendance record for a day the captain could not check in (marked as MANUAL).': 'بيعمل سجل حضور ليوم ماقدرش الكابتن يسجل فيه (متعلّم كـ MANUAL).',
  'Manual check-in registered': 'الحضور اليدوي اتسجل ✅',
  'Ready Messages': 'الرسائل الجاهزة',
  'Save message templates and send them to captains as an in-app notification with an instant push.': 'احفظ رسائل جاهزة وابعتها للكباتن كإشعار داخل التطبيق مع إشعار فوري على الجهاز.',
  'New template': 'رسالة جديدة',
  'Edit template': 'تعديل الرسالة',
  'Template title': 'عنوان الرسالة',
  'Message body': 'نص الرسالة',
  'Template saved': 'الرسالة اتحفظت ✅',
  'Template deleted': 'الرسالة اتشالت ✅',
  'Delete template?': 'تحذف الرسالة دي؟',
  'Send to:': 'الإرسال إلى:',
  'All active captains': 'كل الكباتن النشطين',
  'Specific captain': 'كابتن محدد',
  'Send "{t}" as a notification + push?': 'تبعت «{t}» كإشعار داخل التطبيق + إشعار فوري؟',
  'Message sent to {n} captain(s)': 'الرسالة وصلت لـ {n} كابتن',
  'No templates yet. Add your first one.': 'مفيش رسائل محفوظة لسه — ضيف أول رسالة.',

  // ---------- إشعارات الآيفون ntfy (d86) ----------
  '📱 iPhone push (ntfy)': '📱 إشعارات الآيفون (ntfy)',
  'When location tracking stops for a captain on shift, a loud push arrives on your iPhone via the free ntfy app — even when the app is fully closed.': 'لما بث الموقع يقف لأي كابتن على الشيفت، توصلك زقّة قوية على آيفونك عبر تطبيق ntfy المجاني — حتى لو التطبيق مقفول تماماً.',
  'Enabled:': 'مفعّل:',
  'Topic: letters, digits, _ and - (4-64 chars)': 'اسم القناة: حروف إنجليزي وأرقام و _ و - (من 4 لـ 64 حرف)',
  'ntfy settings saved': 'إعدادات ntfy اتحفظت',
  'Test push': 'إرسال تجريبي',
  'Test push sent — check your iPhone lock screen': 'الإشعار التجريبي اتبعت — بص على شاشة قفل الآيفون',
  'Manual send': 'إرسال يدوي',
  'Title': 'العنوان',
  'Message': 'الرسالة',
  'High': 'عالية',
  'Max (urgent)': 'القصوى (طارئ)',
  'Normal': 'عادية',
  'Manual push sent': 'الإشعار اليدوي اتبعت',
  'Title and message are required': 'العنوان والرسالة مطلوبين',
  'Sent OK: {a} / Failed: {b}': 'نجحت: {a} / فشلت: {b}',
  'No pushes sent yet.': 'لسه مفيش إشعارات اتبعتت.',
  'The topic name is the protection — anyone who knows it can send to your channel. Use a long name that is hard to guess.': 'اسم القناة هو الحماية — أي حد يعرفه يقدر يبعت على قناتك. استخدم اسم طويل صعب التخمين.',
  'iPhone steps: install the free ntfy app, add a subscription with the topic above, then press Test push while the screen is locked.': 'خطوات الآيفون: ثبّت تطبيق ntfy المجاني، اعمل اشتراك جديد باسم القناة اللي فوق، وبعدين دوس «إرسال تجريبي» وإنت مقفل الشاشة.',
  'ntfy status unavailable (server patch not installed yet).': 'حالة ntfy مش متاحة (باتش السيرفر لسه منزلش).',
  // ---------- زقّة قوية لكل موظف (d87 — سيرفر S32) ----------
  '⚡ Loud push': '⚡ زقّة قوية',
  '⚡ Loud push sends a max-priority ntfy notification to a captain\'s private channel — it rings even when their app is closed. Channels are managed from the ntfy card in Settings.': '⚡ «زقّة قوية» بتبعت إشعار ntfy بأولوية قصوى على قناة الكابتن الخاصة — بترن حتى لو التطبيق مقفول. القنوات بتتدار من كارت ntfy في الإعدادات.',
  'All captains with a channel': 'كل الكباتن اللي عندهم قنوات',
  'Priority': 'الأولوية',
  'Send this as a loud ntfy push (max priority)?': 'تبعت ده كزقّة قوية عبر ntfy (أولوية قصوى)؟',
  'Loud push sent: {a} ok / {b} failed': 'الزقّة اتبعتت: {a} نجح / {b} فشل',
  'No captain has a channel yet. Generate channels from the ntfy card in Settings.': 'مفيش كابتن عنده قناة لسه. ولّد القنوات من كارت ntfy في الإعدادات.',
  'Captain channels (per-person loud push)': 'قنوات الكباتن (زقّة قوية لكل شخص)',
  'Generate a private ntfy channel for each captain, then share their channel name with them once. They subscribe in their ntfy app and receive your loud pushes directly.': 'ولّد قناة ntfy خاصة لكل كابتن، وابعتله اسم قناته مرة واحدة بس. يعمل اشتراك في تطبيق ntfy عنده وهيوصله الزقّة القوية بتاعتك على طول.',
  '👥 Manage captain channels': '👥 إدارة قنوات الكباتن',
  'ntfy captain channels unavailable (server patch S32 not installed yet).': 'قنوات الكباتن مش متاحة (باتش السيرفر S32 لسه منزلش).',
  'No channel': 'مفيش قناة',
  'Generate': 'توليد',
  'Regenerate': 'توليد جديد',
  'Replace this channel with a new one? The captain must subscribe again.': 'تستبدل القناة دي بواحدة جديدة؟ الكابتن لازم يعمل اشتراك من جديد.',
  'Channel generated and saved': 'القناة اتولدت واتحفظت',
  'Remove': 'إزالة',
  'Remove channel?': 'تشيل القناة؟',
  'Channel removed': 'القناة اتشالت',
  '⚡ Generate for all captains without a channel': '⚡ توليد لكل الكباتن اللي من غير قناة',
  'All captains already have channels': 'كل الكباتن عندهم قنوات خلاص',
  'Generate private channels for {n} captains?': 'توليد قنوات خاصة لـ {n} كابتن؟',
  'Channels generated: {n}': 'اتولدت قنوات: {n}',
  '{n} of {m} captains have a channel': '{n} من {m} كباتن عندهم قناة',
  'The channel name is the protection — share it with the captain only, and only through a private message.': 'اسم القناة هو الحماية — ابعتله للكابتن بس، وفي رسالة خاصة فقط.',
  'Test loud push for this captain': 'إرسال تجريبي قوي للكابتن ده'
};

// d92 — رسائل الشبكة بقت عربي (كانت بتظهر إنجليزي على واجهة عربية) + تشخيص أوضح لفشل اللوجين
AR['Cannot reach the server. Check your connection and try again.'] = 'مقدرناش نوصل للسيرفر. اتأكد من اتصال الإنترنت وحاول تاني.';
AR['The server is not responding correctly. Please try again shortly.'] = 'السيرفر رد برد مش متوقع — بنعيد المحاولة تلقائيًا. لو استمرت حاول تاني بعد لحظات.';
AR['You are offline. Connect to the internet and try again.'] = 'أنت أوفلاين — وصّل النت وحاول تاني.';
AR["The server is working — the problem is the phone's network. Switch between Wi-Fi and mobile data, or retry in a moment."] = 'السيرفر شغال تمام — المشكلة من شبكة الموبايل نفسها. بدّل بين الواي فاي وبيانات الموبايل أو حاول تاني بعد لحظات.';
AR['Cannot reach Google servers from this network. Switch network and try again.'] = 'مش قادرين نوصل لسيرفرات جوجل من الشبكة دي. بدّل الشبكة (واي فاي / بيانات) وحاول تاني.';

// d93 — تشخيص أدق + الحل العملي (قفل/فتح النت هو اللي بيحل فعلاً حسب بلاغ الكباتن)
AR['The server is working — we switched to a working connection. Try again in a moment.'] = 'السيرفر شغال تمام — حوّلنا الاتصال على رابط شغال تلقائيًا. حاول تاني بعد لحظات.';
AR['Internet works, but the mobile network cannot reach Google servers right now. Turn mobile data OFF and ON (or airplane mode), then try again.'] = 'النت شغال بس شركة المحمول مش واصلة لسيرفرات جوجل دلوقتي. اقفل بيانات النت وافتحها تاني (أو فعّل وضع الطيران) وحاول — ده بيحل المشكلة فورًا.';
AR['No internet on this phone right now. Reconnect and try again.'] = 'مفيش نت على الموبايل خالص دلوقتي. وصّل النت (أو بدّل واي فاي / بيانات) وحاول تاني.';

// d97 — تجميع الريبورت لكل كابتن + تنزيل بنفس الشكل المجمّع (كل أنواع الريبورت اللي ليها كباتن)
AR['Report layout'] = 'شكل العرض';
AR['Grouped by captain'] = 'مجمّع حسب الكابتن';
AR['Flat list'] = 'تفصيلي';
AR['Tap a captain to show or hide their day-by-day details.'] = 'دوس على أي كابتن تظهر أو تخفي تفاصيله يوم بيوم.';
AR['Expand all'] = 'فتح الكل';
AR['Collapse all'] = 'طي الكل';
AR['Download grouped (CSV)'] = 'تنزيل مجمّع (CSV)';
AR['Grouped export ready: {c} captains, {n} rows'] = 'الملف المجمّع جاهز: {c} كابتن، {n} سجل';
AR['Summary per captain'] = 'ملخص لكل كابتن';
AR['Details by captain'] = 'التفاصيل لكل كابتن — يوم بيوم';
AR['Records'] = 'عدد السجلات';
AR['Total'] = 'الإجمالي';

// d99 — بوابة Traccar Client على شاشة الدخول (آيفون فقط): نص مبسط بالعامية بدون العبارة التقنية القديمة
// + خطوات + صورتين حقيقيتين من التطبيق لزرار «تتبع مستمر» + زرار تأكيد يقفل فورم الدخول لحد ما يدوسه
// — نافذة التذكير بعد الدخول (d98) اتشالت مكانها البوابة قبل الدخول — وكارت جوجل ماب (d55) وخطوة اللينك في الحضور اتشالوا نهائيًا
AR['⚠️ IMPORTANT for iPhone — before you sign in'] = '⚠️ مهم جدًا للآيفون — قبل ما تسجّل الدخول';
AR['You MUST open the Traccar Client app FIRST and turn ON "Continuous tracking" (like the two pictures below), keep it running in the background for your whole shift, then sign in. If Traccar Client is off, your location tracking will NOT be recorded and you will not appear on the map.'] = 'لازم تفتح تطبيق Traccar Client الأول وتفعّل خيار «تتبع مستمر» (Continuous tracking) — زي الصورتين اللي تحت — وتسيب التطبيق شغال في الخلفية طول الشيفت، وبعد كده سجّل الدخول عادي. لو التطبيق مش شغال، تتبع موقعك مش هيتسجل ومش هتظهر للإدارة على الخريطة.';
AR['Steps:'] = 'الخطوات:';
AR['1. Open the Traccar Client app'] = '١. افتح تطبيق Traccar Client';
AR['2. Turn ON "Continuous tracking" — exactly like the two pictures above'] = '٢. فعّل خيار «تتبع مستمر» — زي الصورتين اللي فوق دول بالظبط';
AR['3. Come back here and sign in — keep the app open in the background the whole shift'] = '٣. ارجع هنا وسجّل الدخول عادي — وسيب التطبيق شغال في الخلفية طول الشيفت';
AR['In the app (Arabic): the "تتبع مستمر" switch must be ON like this'] = 'في تطبيق Traccar Client (بالعربي): زرار «تتبع مستمر» لازم يكون مفعّل زي الصورة دي';
AR['In the app (English): "Continuous tracking" must be ON like this'] = 'في تطبيق Traccar Client (بالإنجليزي): زرار «Continuous tracking» لازم يكون مفعّل زي الصورة دي';
AR['Continuous tracking switch ON in the app (Arabic)'] = 'زرار تتبع مستمر مفعّل في التطبيق (عربي)';
AR['Continuous tracking switch ON in the app (English)'] = 'زرار تتبع مستمر مفعّل في التطبيق (English)';
AR['Done — Traccar Client is running'] = 'تمام — التطبيق شغال والتتبع المستمر مفعّل';
AR['Sign-in stays locked until you tap the button above'] = 'تسجيل الدخول متقفل لحد ما تدوس زرار التأكيد اللي فوق';
AR['Confirmed — you can sign in below'] = 'تم التأكيد — سجّل الدخول من تحت عادي';

// d100 — مفاتيح ناقصة قديمة (home/native-help/records/messages) اكتملت مع تنظيف بقايا جوجل ماب
AR['The tracking service is not running (Android may have stopped it). Your supervisor sees "Tracking unavailable".'] = 'خدمة التتبع مش شغالة (أندرويد ممكن يكون وقفها). المشرف هيشوف «التتبع غير متاح».';
AR["Today's shift"] = 'شيفت النهارده';
AR['Battery optimization / "battery saver" on some phones (Xiaomi, Huawei, Oppo, Samsung and others) can pause apps in the background. If tracking stops, open the battery settings below and choose "Unrestricted" or "Don\'t optimize" for this app.'] = 'تحسين البطارية / «موفّر البطارية» في بعض الموبايلات (شاومي، هواوي، أوبو، سامسونج وغيرهم) ممكن يوقف التطبيقات في الخلفية. لو التتبع وقف، افتح إعدادات البطارية اللي تحت واختار «بدون قيود» أو «متخصصّش» لهذا التطبيق.';
AR['Location "while using the app" (precise): to check you in and track your shift. We do not ask for "all the time" location.'] = 'الموقع «وأنت بتستخدم التطبيق» (دقيق): عشان تسجل الحضور وتتبع الشيفت. مش بنطلب موقع «طول الوقت» خالص.';
AR['Turning off Location, revoking the permission, or force-stopping the app stops tracking. The dashboard then shows "Tracking unavailable" - not that you left the branch.'] = 'لو قفلت الموقع، أو سحبت الصلاحية، أو قفلت التطبيق بالكامل — التتبع هيوقف والداشبورد هيظهر «التتبع غير متاح» — وده مش معناه إنك سبت الفرع.';
AR['Employees on leave appear as "On leave", never as absent.'] = 'الموظفين في إجازة بيظهروا «في إجازة» — مش غايبين أبدًا.';
AR['⚡ Loud push sends a max-priority ntfy notification to a captain\'s private channel — it rings even when their app is closed. Channels are managed from the ntfy card in Settings.'] = '⚡ الزقّة القوية بتبعت إشعار ntfy بأعلى أولوية على قناة الكابتن الخاصة — بيرن حتى لو التطبيق مقفول. القنوات بتتظبط من كارت ntfy في الإعدادات.';

// d101 — عداد البريك الحي في المراقبة المباشرة
AR['Break timer'] = 'عداد البريك';
AR['Total break this shift: {m} min'] = 'إجمالي البريك في الشيفت: {m} دقيقة';
AR['Break counter: it counts up live while a captain is on break, and the total keeps the saved minutes when he takes another break.'] = 'عداد البريك بيعد حيًا طول ما الكابتن في البريك — والإجمالي بيكمل عالتايم المحفوظة لما يقفل ويأخد بريك تاني.';

// d102 — تغيير الفرع/الشيفت أثناء الشيفت (حتى بعد الحضور)
AR['Changed during the shift ✅ attendance, live tracking and captain notification updated.'] = 'اتغير أثناء الشيفت ✅ — سجل الحضور والتتبع المباشر اتنقلوا للفرع الجديد وتبعت إشعار للكابتن.';
AR['You can change the shift or branch even after check-in - attendance and live tracking follow the new branch automatically, and the captain gets a notification.'] = 'تقدر تغير الشيفت أو الفرع حتى بعد تسجيل الحضور — سجل الحضور والتتبع المباشر بيتبعوا الفرع الجديد أوتوماتيك، والكابتن بيوصله إشعار.';
AR['This day already has attendance, so the day itself is locked - but you can still change the shift or branch (attendance follows automatically). Cancelling or creating a new assignment for this day is not possible.'] = 'اليوم ده ليه سجل حضور فاليوم نفسه مقفول — بس تقدر تغير الشيفت أو الفرع عادي (والحضور بيتبع الفرع الجديد أوتوماتيك). الإلغاء أو إنشاء تعيين جديد لليوم ده مش ممكن.';

// d104 — إنشاء طلبات الأدمن لأي كابتن + اعتماد فوري (S46 / GAS v153) + إكمال ترجمات أنواع الطلبات الناقصة
AR['New request for a captain'] = 'طلب جديد لكابتن';
AR['Captain (ID)'] = 'الكابتن (بالـ ID)';
AR['Captain ID'] = 'رقم الكابتن';
AR['Request type'] = 'نوع الطلب';
AR['Leave type'] = 'نوع الإجازة';
AR['Time'] = 'الوقت';
AR['Create'] = 'إنشاء';
AR['Choose the captain'] = 'اختار الكابتن الأول';
AR['Unknown captain ID.'] = 'رقم الكابتن مش معروف.';
AR['The two captains must be different.'] = 'لازم الكابتنين يكونوا مختلفين.';
AR['Start typing to pick a captain'] = 'اكتب عشان تختار كابتن';
AR['Captains list failed to load - type the captain ID exactly.'] = 'قائمة الكباتن ماجتش — اكتب رقم الكابتن بالظبط.';
AR['Approve immediately'] = 'اعتماد فوري';
AR['When checked, the request is created and approved in one step with its full effect (leave days recorded, shift end changed, swaps applied). When unchecked, it goes to the normal pending list (swaps wait for the other captain first).'] = 'لو متعلمة: الطلب بيتاعتمد فوراً وهو بيتعمل بأثره الكامل (تسجيل أيام الإجازة، تغيير نهاية الشيفت، تطبيق التبديل). لو مش متعلمة: بيتحط عادي في القائمة المنتظرة (وتبديل الشيفتات بيستنى موافقة الزميل الأول).';
AR['Request created and approved'] = 'الطلب اتعمل واتاعتمد';
AR['Request created - waiting for the admin'] = 'الطلب اتعمل — منتظر اعتماد الأدمن';
AR['Request created - waiting for the other captain'] = 'الطلب اتعمل — منتظر موافقة الزميل';
AR['A day you are off now (the other captain will work)'] = 'يوم انت راحة فيه دلوقتي (الزميل هيشتغل فيه)';
AR['From'] = 'من';
AR['To'] = 'إلى';
AR['must be a date'] = 'لازم يكون تاريخ صحيح';
AR['must be a time'] = 'لازم يكون وقت صحيح';
// إكمال ترجمات أنواع الطلبات اللي كانت ناقصة (كانت بتظهر إنجليزي في الواجهة العربية)
AR['Annual leave'] = 'إجازة سنوية';
AR['Sick leave'] = 'إجازة مرضية';
AR['Other leave'] = 'إجازة أخرى';
AR['Shift swap'] = 'تبديل وردية';
AR['Days-off swap'] = 'تبديل أيام راحة';

// d111 — تبديل الأواف بالدوس على الأيام (أدمن + كابتن)
AR['Tap a day off from each captain - the swap is built for you below.'] = 'دوس على يوم أواف من كل كابتن — التبديلة هتتكون تحت لوحدها.';
AR['Pick the day he gives up'] = 'اختار اليوم اللي هيسيبه';
AR['Add a second swap (optional)'] = 'إضافة تبديلة تانية (اختياري)';
AR['Remove second swap'] = 'إلغاء التبديلة التانية';
AR['Second swap: tap one more day from each captain (badge 2).'] = 'التبديلة التانية: دوس على يوم كمان من كل كابتن (علامة 2).';
AR['{a} will be off {x} instead of {y}'] = '{a} هيبقى أواف {x} بدل {y}';
AR['1. Your days off - pick the one you give'] = '1. أيام أوافك — اختار اليوم اللي هتسيبه';
AR['2. Your work days - pick the one you want off'] = '2. أيام شغلك — اختار اليوم اللي عايزه أواف';
AR['You will be off {x} instead of {y} - the other captain covers {x} and you cover {y}.'] = 'هتبقى أواف {x} بدل {y} — زميلك هيغطي {x} وانت هتغطي {y}.';
AR['Tap one day from each section - the result appears here.'] = 'دوس على يوم من كل قسم — النتيجة هتظهر هنا.';
AR['Pick one day from each section.'] = 'اختار يوم من كل قسم.';
AR['No work days in the next two weeks'] = 'مفيش أيام شغل في الأسبوعين الجايين';

// d113 — فورم الكابتن v3: كارت أوافك + كارت أواف زميلك (بيختار أيامه بنفسه)، زوج أو زوجين
AR['Tap one of your days off and one of his - that is one swap. Tap another pair if you are swapping both days.'] = 'دوس على يوم أواف من عندك ويوم أواف من عنده — دي تبديلة واحدة. ولو هتبدلوا اليومين، دوس على زوج تاني.';
AR['Searching...'] = 'بدوّر...';
AR['Pick the day you give up'] = 'اختار اليوم اللي هتسيبه';
AR['No days off in the next two weeks'] = 'مفيش أيام راحة في الأسبوعين الجايين';
AR['Your days off'] = 'أيام أوافك';
AR['Days off of {p}'] = 'أيام أواف {p}';
AR["Your colleague's days off"] = 'أيام أواف زميلك';
AR['Pick his day off that you take - you choose it yourself, he already knows about the swap.'] = 'اختار يوم أوافه اللي هتاخده — انت بتختاره بنفسك، هو عارف بالتبديلة أصلًا.';
AR['Choose your colleague first - then pick his day off here.'] = 'اختار زميلك الأول — وبعدين اختار يوم أوافه من هنا.';
AR['You are on leave that day'] = 'انت في إجازة في اليوم ده';
AR['You are off that day too'] = 'انت أواف في اليوم ده برضه';
AR['You are on leave'] = 'انت في إجازة';
AR['You are off too'] = 'انت أواف برضه';
AR['Swap {n}: you will be off {x} instead of {y} \u21c4 {p} will be off {y} instead of {x}.'] = 'تبديلة {n}: هتبقى أواف {x} بدل {y} \u21c4 {p} هيبقى أواف {y} بدل {x}.';
AR['Choose your colleague above first.'] = 'اختار زميلك من فوق الأول.';
AR['Tap one of your days off and one of his - that is one swap.'] = 'دوس على يوم أواف من عندك ويوم أواف من عنده — دي تبديلة واحدة.';
AR['Good - now tap one of his days off to complete the swap.'] = 'تمام — دلوقتي دوس على يوم أواف من عنده عشان تكمّل التبديلة.';
AR['Good - now tap one of your days off to complete the swap.'] = 'تمام — دلوقتي دوس على يوم أواف من عندك عشان تكمّل التبديلة.';
AR['Swap {n}'] = 'تبديلة {n}';
AR['Remove swap {n}'] = 'إلغاء التبديلة {n}';
AR['Complete the second swap or remove it.'] = 'كمّل التبديلة التانية أو الغيها.';
AR['Before'] = 'قبل التبديل';
AR['After'] = 'بعد التبديل';
AR['You'] = 'انت';
AR['off {d}'] = 'أواف {d}';

// d114 — الشيفتات بتتبدل مع أيام الأواف: مين هيغطي شيفت مين
AR["{d}: {b} covers {a}'s shift {s} \u00b7 {a} off"] = '{d}: {b} هيغطي شيفت {a} {s} \u00b7 و{a} أواف';
AR['{d}: {p} covers your shift {s} \u00b7 you off'] = '{d}: {p} هيغطي شيفتك {s} \u00b7 وانت أواف';
AR["{d}: you cover {p}'s shift \u00b7 {p} off"] = '{d}: انت هتغطي شيفت {p} \u00b7 و{p} أواف';

// d115 — اختيار الأسبوع فوق كروت التبديل + تنبيه واضح لما مفيش زوج صالح في الأسبوع (بدل tooltip ✗ بس)
AR['Which week are you editing the days off in?'] = 'هتعدّل أيام الأواف في أنهي أسبوع؟';
AR['Current week'] = 'الأسبوع الحالي';
AR['Next week'] = 'الأسبوع اللي بعده';
AR['In 2 weeks'] = 'بعد أسبوعين';
AR['In 3 weeks'] = 'بعد 3 أسابيع';
AR['No days off this week'] = 'مفيش أيام أواف في الأسبوع ده';
AR['Past day - swaps are only for today or later'] = 'يوم عدى — التبديل من النهاردة وطالع بس';
AR['past'] = 'عدى';
AR['No swappable days this week between {a} and {b}: both appear off on the same days, so every day above is locked. {names} has far more days off than usual this week - shifts for this week are probably not assigned yet. Try another week above, or assign the schedule first.'] = 'مفيش أيام ينفع تتبدل في الأسبوع ده بين {a} و{b}: الاتنين ظاهرين أواف في نفس الأيام، فكل الأيام اللي فوق مقفولة. {names} عنده أيام أواف أكتر بكتير من الطبيعي في الأسبوع ده — غالبًا شيفتات الأسبوع ده لسه ما اتعينتش. جرّب أسبوع تاني من فوق، أو عيّن الجدول الأول.';
AR["No swappable days this week between {a} and {b}: both are off on the same days, and a swap needs each captain working on the other one's day off. Try another week above or another captain."] = 'مفيش أيام ينفع تتبدل في الأسبوع ده بين {a} و{b}: الاتنين أواف في نفس الأيام، والتبديل محتاج كل كابتن يكون شغال في يوم أواف التاني. جرّب أسبوع تاني من فوق أو كابتن تاني.';
AR['Note: {names} has far more days off than usual this week - shifts for part of this week may not be assigned yet. You can still swap the available days.'] = 'ملحوظة: {names} عنده أيام أواف أكتر بكتير من الطبيعي في الأسبوع ده — ممكن شيفتات جزء من الأسبوع لسه ما اتعينتش. تقدر تبدّل الأيام المتاحة عادي.';
AR['Note: you appear off on far more days than usual this week - your shifts for part of this week may not be assigned yet. You can still swap the available days, or try another week above.'] = 'ملحوظة: انت ظاهر أواف في أيام أكتر بكتير من الطبيعي في الأسبوع ده — ممكن شيفتات جزء من الأسبوع لسه ما اتعينتش. تقدر تبدّل الأيام المتاحة عادي، أو جرّب أسبوع تاني من فوق.';
AR['No day can be swapped this week: you appear off every day this week, so your shifts for this week are probably not assigned yet. Try another week above, or ask your admin to assign the schedule first.'] = 'مفيش يوم ينفع يتبدل في الأسبوع ده: انت ظاهر أواف كل يوم في الأسبوع، فغالبًا شيفتات الأسبوع ده لسه ما اتعينتش. جرّب أسبوع تاني من فوق، أو اطلب من الأدمن يعيّن الجدول الأول.';

// تبسيط تبديل الأواف — اليوم التاني اختياري، وإجازة حقيقية مميزة عن الأواف
AR['Add another day (optional)'] = 'أضف يوم تاني (اختياري)';
AR['Casual leave'] = 'إجازة اعتيادية';
AR['Tap one of your days off and one of his - that is one swap. A second day is optional.'] = 'دوس على يوم أواف من عندك ويوم أواف من عنده — دي تبديلة واحدة. اليوم التاني اختياري.';
AR['You have no shift that day'] = 'مالكش شيفت في اليوم ده';
AR['You have no shift'] = 'مالكش شيفت';

// دمج قاموس الأدمن القديم (admin-translations.js) — المفاتيح اللي مكتوبة فوق ليها الأولوية دايماً
try {
  const legacy = (globalThis.GOPS_ADMIN_I18N && globalThis.GOPS_ADMIN_I18N.ui) || {};
  for (const k in legacy) if (!(k in AR)) AR[k] = legacy[k];
} catch (e) { /* القاموس القديم اختياري (موجود في admin.html بس) */ }

registerLang('ar', AR, true);
