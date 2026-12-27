const CACHE = 'homecooking-v1';
const FILES = ['./', 'manifest.json', 'icon-192.png', 'icon-512.png',
  ...'ris varka zharka plov kasha sup tushenie vypechka hleb vakuum par tomlenie pizza pasta yogurt'.split(' ').map(n => 'recipes/' + n + '.js')];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Сначала свежая версия из интернета, без сети берётся сохранённая
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.url.split('?')[0].replace(/index\.html$/, '');
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  }).catch(() => caches.match(key)));
});
