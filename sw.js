/* Plokko service worker: keeps the game playable offline.
   The game's own files and the Google Fonts are kept in a cache. Each visit shows the kept copy at once
   and fetches a fresh one in the background, so a new version shows up on the next visit.
   Videos and video sites (YouTube, TikTok…) are never kept: they always come from the network.
   Change VERSION when files are removed or renamed, so old caches are cleared. */
const VERSION = 'puzzly-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-64.png'];
/* small copies of the pictures of Collect and of their dark shapes (about 2 MB). The large ones (about 16 MB in all) are not fetched ahead:
   each is kept once it has been shown, and until then its small copy stands in when there is no network. One that fails to load does not stop
   the game from being kept */
const ART = ['ship', 'tree', 'rocket', 'balloon', 'castle', 'windmill', 'train', 'noodle', 'lantern', 'peacock', 'turtle', 'ocean', 'lighthouse', 'mushroom', 'ice', 'phoenix', 'demon', 'beasts', 'clock', 'giant', 'dragon', 'fox', 'whale', 'kraken', 'lion', 'knight', 'sage', 'market', 'bakery', 'dino', 'mountain', 'spa', 'rice', 'koi', 'sub', 'gate', 'robot', 'giong'].flatMap(n => [`./art/${n}-s.webp`, `./art/${n}-shadow-s.webp`]);
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE).then(() => Promise.allSettled(ART.map(f => c.add(f))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const u = new URL(r.url);
  const own = u.origin === self.location.origin, font = FONT_HOSTS.includes(u.hostname);
  if (!own && !font) return;
  if (own && /\.(mp4|m4v|webm|mov|ogv|mp3|m4a)$/i.test(u.pathname)) return;
  /* the game's page, with or without index.html in the address, is kept as one copy */
  const scope = new URL('./', self.location).pathname;
  const page = r.mode === 'navigate' && (u.pathname === scope || u.pathname === scope + 'index.html');
  const key = page ? './index.html' : r;
  e.respondWith(caches.open(VERSION).then(async c => {
    const kept = await c.match(key, { ignoreSearch: page });
    const fresh = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(key, res.clone());
      return res;
    }).catch(() => kept || Response.error());
    if (kept) { e.waitUntil(fresh.catch(() => {})); return kept; }
    return fresh;
  }));
});
