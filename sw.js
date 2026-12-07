// مسودة service worker محلية — مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل
const CACHE = 'arabic-snake-game-v5';
const PREFIX = 'arabic-snake-game-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
