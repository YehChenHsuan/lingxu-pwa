// Service Worker：預先快取全部遊戲檔，離線可玩。版本號由 tools/build_assets.py 依檔案內容雜湊產生，內容一改就換新快取。
const CACHE = 'lingxu-__VERSION__';
const FILES = __FILES__;
// cache: 'reload'：預快取時略過瀏覽器 HTTP 快取，避免新版快取裡混進舊檔（GitHub Pages 會快取 10 分鐘）
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lingxu-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // 快取優先；沒有就上網抓並補進快取（音樂等大檔可延後下載）
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
