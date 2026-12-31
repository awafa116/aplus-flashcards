// Keeps a copy of the app's own files (never anyone's progress) so it opens without a connection. V must match the ?v= in index.html.
const V = '7', NAME = 'aplus-' + V;
const FILES = ['./', ...['style.css', 'cards.js', 'objectives.js', 'store.js', 'app.js', 'firebase.js', 'account.js'].map(f => `${f}?v=${V}`), 'favicon.png', 'icon-192.png', 'manifest.json'];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('aplus-') && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  // Versioned files never change, so use the copy; for the rest, prefer the newest.
  if (u.searchParams.has('v')) e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
  else e.respondWith(fetch(r).catch(async () => await caches.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
});
