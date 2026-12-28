/* Ground OPS Tracker service worker - FAST LOAD (build d117 — precache unified-d117: d117: إصلاح «البريك الشبح» (S55 GAS v169 بنفس روابط الـAPI) — بريك مفتوح من شيفت فات كان مرجعه بيعدّي للشيفت الجديد فبدء البريك يرجع نجاح شكلي من غير بريك حقيقي: التطبيق جايب 0/60 والداشبورد شارة On break من غير عداد؛ دلوقتي «بدأ أصلًا» بس لو البريك المفتوح بتاع حضور الشيفت الحالي، واليتيم يتقفل عند نهاية شيفتُه ويتنضف مرجعه، والحضور الجديد بينضف أي مرجع قديم، وشارة البريك عند الأدمن والكابتن ما تظهرش إلا لبريك فعلي في الشيفت الحالي، وحالة ON_BREAK القديمة من الموبايل بتتصحح — قواعد المكان والموافقات زي ما هي حرفيًا // d116: إصلاح «Server is busy» الشامل في كل مكان (S53+S54 GAS v168) — كل كتابة مستخدم (حضور/انصراف/بريك وصلاة/طلبات/موافقة ورفض/CRUD/إعدادات) بتستنى قفل السيرفر 25 ثانية بدل 6 وبتعيد المحاولة تلقائيًا لحد 8 مرات ببانر عربي «بنحاول تاني» بدل رسالة خطأ إنجليزي، والقراءات والنبضات والخلفية إعادة صامتة؛ بدء وقفل البريك idempotent فالدقايق ما تتضاعفش مهما اتعادت المحاولة أو ضاع الرد، والدوسة المزدوجة على نفس الأكشن ترجع نفس النتيجة، والحضور/الانصراف/القرار المتكرر بيرجع نجاح، وإنشاء طلب مطابق بيرجع نفس الطلب بدل نسخة تانية؛ الشغل الخلفي بيتنازل للمستخدم (قفل 3 ثواني ثم تأجيل)، ونبضة الموقع 10 ثواني، وفحص التنبيهات والأرشفة ما بيحبسوش القفل زي الأول — تسلسل الموافقات وقواعد الجيوفانس والشغل زي ما هي حرفيًا // d115: إصلاح رسالة «Server is busy» عند فتح تاب الطلبات والإشعارات وقت تغيير الشيفتات — قراءة طلبات الأدمن والكابتن بقت بره قفل الكتابة على السيرفر (S52 GAS v167) فما بتقفش في طابور نبضات الموقع والحضور، وصيانة إنهاء الطلبات المنتهية بتشتغل انتهازيًا كل 5 دقايق بقفل قصير وتتأجل لو السيرفر زحمة؛ إعادة محاولة «مشغول» للقراءات والنداءات الخلفية بقت صامتة من غير بانر (البانر يفضل بس للأفعال اللي مستني نتيجتها زي الحضور والموافقة)، تحديث القوائم بقى نداء واحد في المرة والبيانات القديمة تفضل ظاهرة أثناء التحديث ولو فشل بدل Loading، وقايمة الإشعارات تفتح فورًا وتتحدث في الخلفية وتعليم الكل كمقروء يظهر فورًا — الموافقة والرفض وكل الكتابات زي ما هي مقفولة ومسلسلة // d114: أسابيع «تبديل أيام راحة» بقت تقويمية ثابتة من الأحد للسبت عند الأدمن والكابتن — الأسبوع الحالي يبدأ أحد الأسبوع ده مهما كان النهاردة إيه وبعده 3 أسابيع بتواريخها، وأيام الأسبوع الحالي اللي عدت باينة عند الأدمن مقفولة بـ«عدى» والاقتراح التلقائي ما بيختارهاش — بدون أي تعديل في السيرفر // d113: إصلاح «تبديل أيام راحة» عند الأدمن والكابتن — أيام الأواف اللي جاية من الروستر (leave_type OFF) بقت أواف حقيقي قابل للتبديل بدل ما تتقرأ إجازة وتتقفل، والإجازة الحقيقية بس (سنوية/اعتيادية/مرضية) هي اللي باهتة ومكتوب نوعها؛ الفورم أبسط: دوسة على يوم أواف من كل كابتن = تبديلة واحدة واليوم التاني اختياري بزر «أضف يوم تاني (اختياري)»؛ ولو مفيش تبديلة ممكنة في الأسبوع سطر واحد قصير بالسبب الحقيقي المحسوب من الجدول (مين مالوش أواف/الأواف واقع على أواف أو إجازة التاني) بدل تنبيهات طويلة — مع سيرفر S51 GAS v166 // d112: اختيار الأسبوع في فورم «تبديل أيام راحة» عند الأدمن والكابتن — أزرار فوق الكروت (الأسبوع الحالي واللي بعده لحد 4 أسابيع بتواريخها) والأيام المعروضة لأسبوع واحد بس بدل أسبوعين مخلوطين، والاختيار محفوظ عبر التنقل بين الأسابيع، وتنبيه واضح لو مفيش يوم ينفع يتبدل في الأسبوع المعروض بدل علامة ✗ بس؛ والانصراف المبكر عند الأدمن بقى يقبل تاريخ امبارح للشيفت اللي بدأ امبارح وممتد لبعد نص الليل مع تنبيه تحت التاريخ — بدون أي تعديل في السيرفر // d111: إعادة تصميم «تبديل أيام راحة» (بموافقة الأدمن) — الأدمن: كارت لكل كابتن بأيام أوافه أزرار تدوس عليها بدل القوائم المنسدلة Pair 1/2، أزواج مرقمة، التبديلة التانية اختيارية بزر إضافة، والاختيارات الغلط معطلة بسببها؛ الكابتن: اختيار الزميل من بحث بالاسم، أيام أوافه ظاهرة فورًا، وأيام أواف زميله بيختارها بنفسه (متفق معاه أصلًا) — تبديلة واحدة أو اتنين حسب الحالة؛ الملخص بقى صريح بتبديل الشيفتات سطر بسطر (مين هيغطي شيفت مين بمواعيده وفرعه) في الشاشتين — بدون أي تعديل في السيرفر (اعتماد السواب بيبدل الشيفتات فعليًا أصلًا) // d110: فورم «تبديل أيام راحة» بقى أزواج «يوم مع يوم» (بموافقة الأدمن) — أيام الأواف الحالية بتظهر تلقائي من الجدول للأسبوعين الجايين لكل كابتن، الاختيارات الغلط بتتعطل بعلامة ✗ مع السبب، الطرف التاني في الزوج بيتقترح أوتوماتيك، معاينة «الأواف الجديد» قبل الإنشاء، الزوج الاختياري بيتولد كطلب تاني بنفس الضغطة، وApprove immediately بقى زرين واضحين بدل checkbox — بدون أي تعديل في السيرفر // d109: زرار «ابدأ البريك» بقى يطلب تأكيد قبل ما يسجل — نافذة تأكيد عربي/إنجليزي بتعرض الدقايق المتبقية، «أيوه» بس هيبدأ مسار البريك (GPS ثم startBreak) و«إلغاء» تقفل من غير أي تأثير (شكاوى دوسات بالغلط على الموبايل تسجل بريك غصب عن الكابتن)) */
importScripts('./precache-manifest.js');
const CACHE = `gops-${self.GOPS_PRECACHE.version}`;
const SHELL = self.GOPS_PRECACHE.files;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('gops-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (event) => { if (event.data === 'SKIP_WAITING') self.skipWaiting(); });

// 👇 دالة جديدة بتفتح التطبيق من الكاش فوراً وتحدث في الخلفية
async function handleNavigation(req) {
  const cache = await caches.open(CACHE);
  const isAdmin = req.url.includes('admin.html');
  const fallbackUrl = isAdmin ? './admin.html' : './index.html';
  
  const cached = (await cache.match(req, { ignoreSearch: true })) || (await cache.match(fallbackUrl));
  
  if (cached) {
    // لو الملف موجود في الكاش، رجعه فوراً وحدثه في الخلفية
    fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
    }).catch(() => {});
    return cached; 
  }
  
  // لو مش موجود في الكاش، هاته من النت
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return Response.error();
  }
}

const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
async function networkFirst(req, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const res = await Promise.race([fetch(req), timeout(3000)]); // قللنا الوقت لـ 3 ثواني
    if (res && res.ok && req.method === 'GET') cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) || (fallbackUrl && (await cache.match(fallbackUrl))) || Response.error();
  }
}
async function staleWhileRevalidate(req) {
  const cache = await caches.open(CACHE), hit = await cache.match(req, { ignoreSearch: true });
  const refresh = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await refresh) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/service-worker.js') || url.pathname.endsWith('/precache-manifest.js')) return;
  
  if (req.mode === 'navigate') { 
    event.respondWith(handleNavigation(req)); // 👈 بيستخدم الدالة الجديدة
    return; 
  }
  if (url.pathname.endsWith('/config.js')) { event.respondWith(networkFirst(req)); return; }
  event.respondWith(staleWhileRevalidate(req));
});
