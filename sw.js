// Service Worker：預先快取全部遊戲檔，離線可玩。版本號由 tools/build_assets.py 依檔案內容雜湊產生，內容一改就換新快取。
const CACHE = 'lingxu-62ac8f4268';
const FILES = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "js/audio-files.js",
 "js/anims.js",
 "js/engine.js",
 "js/logic/battle.js",
 "js/logic/capture.js",
 "js/logic/explore.js",
 "js/logic/fusion.js",
 "js/logic/monster.js",
 "js/logic/quests.js",
 "js/logic/realm.js",
 "js/logic/state.js",
 "js/main.js",
 "data/campaign.js",
 "data/chapters.js",
 "data/monsters.js",
 "data/skills.js",
 "data/stories.js",
 "data/story.js",
 "data/story10.js",
 "data/story2.js",
 "data/story3.js",
 "data/story4.js",
 "data/story5.js",
 "data/story6.js",
 "data/story7.js",
 "data/story8.js",
 "data/story9.js",
 "data/world.js",
 "assets/img/anim_dewfrog_hop.webp",
 "assets/img/anim_dewfrog_walk.webp",
 "assets/img/anim_emberkit_hop.webp",
 "assets/img/anim_emberkit_walk.webp",
 "assets/img/anim_moss_hop.webp",
 "assets/img/anim_moss_walk.webp",
 "assets/img/bg_forest.webp",
 "assets/img/bg_title.webp",
 "assets/img/bg_town.webp",
 "assets/img/bg_valley.webp",
 "assets/img/cauldron.webp",
 "assets/img/dewfrog.webp",
 "assets/img/emberkit.webp",
 "assets/img/hero.webp",
 "assets/img/lulu.webp",
 "assets/img/moss.webp",
 "assets/img/pano_forest.webp",
 "assets/img/pano_valley.webp",
 "assets/img/suyao.webp",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png"
];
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
