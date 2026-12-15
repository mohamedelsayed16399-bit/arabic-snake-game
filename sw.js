// مسودة service worker محلية — مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل
const CACHE = 'arabic-snake-game-v6';
const PREFIX = 'arabic-snake-game-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
// الصفحة: الشبكة الأول (أي تحديث يوصل فورًا)، والكاش بديل لما النت يقع
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    fetch(req).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp).catch(() => {})); return res; })
      .catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
  );
});
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
