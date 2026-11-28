// Service Worker：預先快取全部遊戲檔，離線可玩。版本號由 tools/build_assets.py 依檔案內容雜湊產生，內容一改就換新快取。
const CACHE = 'lingxu-79806a87f5';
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
 "data/monsters.js",
 "data/skills.js",
 "data/story.js",
 "data/story2.js",
 "data/world.js",
 "assets/img/anim_emberkit_hop.webp",
 "assets/img/anim_emberkit_walk.webp",
 "assets/img/ashmouse.webp",
 "assets/img/azureqilin.webp",
 "assets/img/bamboo.webp",
 "assets/img/bellfinch.webp",
 "assets/img/bg_cloudpath.webp",
 "assets/img/bg_dock.webp",
 "assets/img/bg_forest.webp",
 "assets/img/bg_title.webp",
 "assets/img/bg_town.webp",
 "assets/img/bg_valley.webp",
 "assets/img/blightjiao.webp",
 "assets/img/blightroc.webp",
 "assets/img/boatman.webp",
 "assets/img/cauldron.webp",
 "assets/img/cloudkoi.webp",
 "assets/img/cloudsheep.webp",
 "assets/img/dewfrog.webp",
 "assets/img/emberkit.webp",
 "assets/img/hero.webp",
 "assets/img/jadedeer.webp",
 "assets/img/lulu.webp",
 "assets/img/magmashell.webp",
 "assets/img/moss.webp",
 "assets/img/pano_cloudpath.webp",
 "assets/img/pano_forest.webp",
 "assets/img/pano_valley.webp",
 "assets/img/pebble.webp",
 "assets/img/rockrhino.webp",
 "assets/img/sandscorp.webp",
 "assets/img/sandtoad.webp",
 "assets/img/skywhale.webp",
 "assets/img/suyao.webp",
 "assets/img/tidalkoi.webp",
 "assets/img/vinegecko.webp",
 "icons/icon-180.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lingxu-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // 快取優先；沒有就上網抓並補進快取（音樂等大檔可延後下載）
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
