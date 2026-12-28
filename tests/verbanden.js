/* Hoe vaak ziet iemand ooit een verband dat er niet is, en hoe vaak vindt de app een echt verband?
   Gebruik: node tests/verbanden.js [aantal mensen] [zaad]
   Elke verzonnen persoon vult 1 jaar in en kijkt elke maand. De helft heeft trage golven: goede en mindere perioden, en gewoonten die meeschuiven. */
const laad = require('./app.js'), { toeval } = laad;
const N = +process.argv[2] || 200, zaad = +process.argv[3] || 1;
const A = laad('links,add,wd,maandEind'), { R, G } = toeval(zaad);
const vijf = v => Math.max(1, Math.min(5, Math.round(v))), kans = p => R() < p;

/* effect: hoeveel punt lager de slaap na alcohol echt is. 0 is niemand met een verband */
function persoon(golf, effect) {
  const D = {}, f = [R() * 6.28, R() * 6.28, R() * 6.28], parts = {};
  for (const k of ['mig', 'gut', 'caf', 'screen', 'late']) parts[k] = [['2025-01-01']];
  let stemming = 0, dronk = false;
  for (let i = 0; i < 365; i++) {
    const d = A.add('2026-01-01', i), g = (n, per) => golf ? .3 * Math.sin(i / 365 * 6.28 * per + f[n]) : 0;
    const dr = g(0, 1.5), h1 = g(1, 1), h2 = g(2, 2), vrij = A.wd(d) > 4, was = dronk;
    stemming = .35 * stemming + .75 * G();
    dronk = kans(.3 + h2 / 2);
    if (kans(.1)) continue;
    D[d] = { d, vk: true,
      sleep: vijf(3.4 + .9 * G() + dr - (was ? effect : 0)), energy: vijf(3.3 + .8 * G() + dr), mood: vijf(3.4 + stemming + dr), tens: vijf(2.6 + .8 * G() - dr),
      work: vrij ? 1 : kans(.8) ? 3 : 1, bed: kans(.4 + h1) ? 3 : kans(.5) ? 2 : 1, snack: 1 + Math.floor(R() * 3), th: [['work', 'fam', 'none'][Math.floor(R() * 3)]],
      food: { veg: 1 + Math.floor(R() * 3), prot: true, ...(kans(.5 + h2) ? { frt: true } : {}), ...(kans(.6) ? { gra: true } : {}) },
      ...(kans(.45 + h1) ? { mv: [{ t: 'Wandelen', min: 30, z: 3 + 2 * Math.floor(R() * 3) }] } : { rest: true }),
      tag: [...(dronk ? ['Alcohol'] : []), ...(kans(.4 + h1) ? ['Tijd met anderen'] : []), ...(kans(.5 + h2) ? ['Buiten geweest'] : [])],
      x: { ...(kans(.12) ? { mig: 2 } : {}), ...(kans(.1) ? { gut: true } : {}), ...(kans(.4) ? { caf: true } : {}), ...(kans(.3 + h1) ? { screen: true } : {}), ...(kans(.2) ? { late: true } : {}) } };
  }
  A.S.days = D; A.S.weeks = {}; A.S.conf = { parts }; A.vers();
}
/* de app openen op de eerste dag na elk maandeinde: m = 1 is na januari, 12 is na december */
const na = m => { A.opDag(m === 12 ? 2027 : 2026, m === 12 ? 1 : m + 1, 1); return A.links(); };
const pct = (a, b) => (100 * a / b).toFixed(1).replace('.', ',') + '%';

let ooit = 0, vroeger = 0, keer = 0, aantal = 0; const wat = {};
for (let i = 0; i < N; i++) {
  persoon(i % 2, 0); let gezien = false, los = false;
  for (let m = 1; m <= 12; m++) {
    const r = na(m), alle = [...r.L, ...r.Z], fout = alle.length > 0; aantal = Math.max(aantal, r.n);
    if (fout) { keer++; gezien = true; alle.forEach(x => wat[x.vraag] = (wat[x.vraag] || 0) + 1); }
    if (r.G.some(x => x.st === 'ja' || x.st === 'wacht')) los = true;
  }
  ooit += gezien; vroeger += los;
}
console.log(`Zonder echt verband, ${N} mensen, 1 jaar, elke maand kijken (tot ${aantal} vergelijkingen)`);
console.log(`  ziet ooit een onterecht verband: ${pct(ooit, N)}`);
console.log(`  zonder de regel van 2 maandeinden zou dat ${pct(vroeger, N)} zijn`);
console.log(`  per keer kijken: ${pct(keer, N * 12)}`);
const M = Math.ceil(N / 2); let half = 0, heel = 0;
for (let i = 0; i < M; i++) { persoon(i % 2, .5); const ja = m => na(m).L.some(x => x.id === 'alc' && x.y === 'sleep' && x.a < x.b); half += ja(6); heel += ja(12); }
console.log(`Een echt verschil van een halve punt (slaap na alcohol), ${M} mensen`);
console.log(`  gevonden na 6 maanden: ${pct(half, M)}, na 12 maanden: ${pct(heel, M)}`);
