/* Laat de app openen zonder internet. Opent altijd meteen de bewaarde versie en haalt op de achtergrond de nieuwste op voor de volgende keer.
   Hier staan alleen bestanden van de app, nooit je gegevens. */
const NAAM = 'sport-tracker', BESTANDEN = ['./', 'taal-en.js', 'voorbeeld.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'lettertypes/barlow-400.woff2', 'lettertypes/barlow-500.woff2', 'lettertypes/barlow-600.woff2', 'lettertypes/barlow-condensed-700.woff2'];
const adres = p => new URL(p, self.registration.scope).href;

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAAM);
  await c.addAll(BESTANDEN.map(p => new Request(adres(p), { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const q = e.request, thuis = adres('./'), kaal = q.url.split(/[?#]/)[0];
  const sleutel = kaal === adres('index.html') ? thuis : kaal;
  if (q.method !== 'GET' || !BESTANDEN.some(p => adres(p) === sleutel)) return;
  const nieuw = (async () => {
    const r = await fetch(sleutel, { cache: 'no-cache' });
    if (r.ok && !r.redirected) await (await caches.open(NAAM)).put(sleutel, r.clone());
    return r;
  })();
  e.waitUntil(nieuw.catch(() => {}));
  e.respondWith((async () => await (await caches.open(NAAM)).match(sleutel) || nieuw)());
});
