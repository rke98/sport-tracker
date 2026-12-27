/* Laat de app openen zonder internet. Opent altijd meteen de bewaarde versie en haalt op de achtergrond de nieuwste op voor de volgende keer.
   Hier staan alleen bestanden van de app, nooit je gegevens. */
const NAAM = 'sport-tracker', BESTANDEN = ['./', 'taal-en.js', 'voorbeeld.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'lettertypes/bricolage.woff2'];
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
  /* de app, de Engelse woorden en het voorbeeld horen bij elkaar: open je de app, dan worden ze samen vernieuwd, of geen van de 3.
     Vroeger werd het voorbeeld pas vernieuwd als je het opende, en dan zag je nog 1 keer het oude */
  const samen = sleutel === thuis ? ['./', 'taal-en.js', 'voorbeeld.js'].map(adres) : [sleutel];
  const nieuw = (async () => {
    const l = await Promise.all(samen.map(u => fetch(u, { cache: 'no-cache' })));
    if (l.every(r => r.ok && !r.redirected)) { const c = await caches.open(NAAM); await Promise.all(l.map((r, i) => c.put(samen[i], r.clone()))); }
    return l[0];
  })();
  e.waitUntil(nieuw.catch(() => {}));
  e.respondWith((async () => await (await caches.open(NAAM)).match(sleutel) || nieuw)());
});
