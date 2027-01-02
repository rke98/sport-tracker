/* Laat de app openen zonder internet. Opent altijd meteen de bewaarde versie en haalt op de achtergrond de nieuwste op voor de volgende keer.
   Hier staan alleen bestanden van de app, nooit je gegevens.
   De app, de Engelse woorden en het voorbeeld horen bij elkaar (SAMEN). Een nieuwe versie van die 3 komt eerst apart te staan (KLAAR), en wordt pas gebruikt als je de app opnieuw opent.
   Zo krijgt een open scherm nooit woorden uit een andere versie. */
const NAAM = 'sport-tracker', KLAAR = NAAM + '-volgende', SAMEN = ['./', 'taal-en.js', 'voorbeeld.js'],
  LOS = ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-512m.png', 'lettertypes/bricolage.woff2'], BESTANDEN = [...SAMEN, ...LOS];
const adres = p => new URL(p, self.registration.scope).href, af = adres('af');

/* haalt de 3 samen op, of geen van de 3. Het merkteken af komt als laatste: zonder dat teken telt de set niet */
async function haal() {
  const l = await Promise.all(SAMEN.map(p => fetch(adres(p), { cache: 'no-cache' })));
  if (!l.every(r => r.ok && !r.redirected)) throw Error('niet volledig');
  const c = await caches.open(KLAAR); await c.delete(af);
  await Promise.all(l.map((r, i) => c.put(adres(SAMEN[i]), r))); await c.put(af, new Response('1'));
}
/* staat er een volledige nieuwe versie klaar, dan is dat vanaf nu de bewaarde versie */
async function wissel() {
  const n = await caches.open(KLAAR); if (!await n.match(af)) return;
  const c = await caches.open(NAAM), l = await Promise.all(SAMEN.map(p => n.match(adres(p))));
  if (l.every(Boolean)) await Promise.all(l.map((r, i) => c.put(adres(SAMEN[i]), r)));
  await caches.delete(KLAAR);
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAAM), haalOp = l => c.addAll(l.map(p => new Request(adres(p), { cache: 'reload' })));
  await haalOp(LOS); await (await c.match(adres('./')) ? haal() : haalOp(SAMEN)); await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const q = e.request, thuis = adres('./'), kaal = q.url.split(/[?#]/)[0], sleutel = kaal === adres('index.html') ? thuis : kaal;
  if (q.method !== 'GET' || !BESTANDEN.some(p => adres(p) === sleutel)) return;
  const samen = SAMEN.some(p => adres(p) === sleutel), klaar = sleutel === thuis ? wissel().catch(() => {}) : Promise.resolve();
  const uit = klaar.then(async () => await (await caches.open(NAAM)).match(sleutel));
  e.respondWith(uit.then(r => r || fetch(sleutel)));
  /* op de achtergrond: de 3 samen als je de app opent, een ander bestand gewoon apart */
  e.waitUntil(uit.then(() => sleutel === thuis ? haal() : samen ? null : fetch(sleutel, { cache: 'no-cache' }).then(async r => { if (r.ok && !r.redirected) await (await caches.open(NAAM)).put(sleutel, r); })).catch(() => {}));
});
