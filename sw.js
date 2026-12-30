const C = 'quiz-pompiers-v219';
const FICHIERS = ['./', 'index.html', 'co.html','echelle.html','img/sgh01.svg','img/sgh02.svg','img/sgh03.svg','img/sgh04.svg','img/sgh05.svg','img/sgh06.svg','img/sgh07.svg','img/sgh08.svg','img/sgh09.svg','img/sortie.svg', 'questions.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FICHIERS.map(f => new Request(f + '?v=' + Date.now(), { cache: 'no-store' }))).catch(() => c.addAll(FICHIERS)))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Pages et données : toujours la dernière version (on contourne aussi le cache du serveur GitHub)
const frais = u => u.pathname.endsWith('/') || /\.(html|json|webmanifest)$/.test(u.pathname);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  let req = e.request;
  if (frais(u)) { const v = new URL(u); v.searchParams.set('_', Date.now()); req = new Request(v.toString(), { cache: 'no-store', credentials: 'same-origin' }); }
  e.respondWith(fetch(req, { cache: 'no-store' }).then(r => { if (r.ok) { const copie = r.clone(); caches.open(C).then(c => c.put(e.request, copie)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
