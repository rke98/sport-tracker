/* Klopt het percentage bij een verband? Van alles waar 70% bij staat, moet ongeveer 70% echt kloppen.
   Gebruik: node tests/kans.js [aantal mensen] [zaad] [deel van de verbanden dat echt bestaat] [hoe groot ze zijn]
   Elke verzonnen persoon heeft eigen, willekeurige verbanden. Wat echt waar is, meten we door dezelfde persoon 12 jaar te laten invullen. */
const laad = require('./app.js'), { toeval } = laad;
const N = +process.argv[2] || 100, zaad = +process.argv[3] || 1, DEEL = +process.argv[4] || .4, TAU = +process.argv[5] || .35;
const A = laad('verbanden,add,wd'), { R, G } = toeval(zaad), vijf = v => Math.max(1, Math.min(5, Math.round(v))), kans = p => R() < p;
A.opDag(2027, 1, 1);
const BEGIN = '2026-01-01', KIJK = [14, 21, 28, 42, 60, 90, 180, 365];

function mens(i) {
  const ef = () => kans(DEEL) ? TAU * G() : 0, e = {};
  for (const k of ['slE', 'slS', 'slP', 'alcS', 'alcE', 'socS', 'outS', 'mvS', 'mvE', 'mvSl', 'latSl', 'eetE', 'snE', 'spSl', 'cafSl', 'scrSl', 'migSl', 'werkP', 'werkE']) e[k] = ef();
  return { e, golf: i % 2, f: [R() * 6.28, R() * 6.28, R() * 6.28], p: { alc: .15 + .3 * R(), soc: .2 + .4 * R(), out: .3 + .4 * R(), mv: .25 + .35 * R(), laat: .2 + .4 * R(), eet: .3 + .4 * R(), sn: .1 + .25 * R(), caf: .15 + .35 * R(), scr: .2 + .4 * R() }, taai: .1 + .4 * R(), slP: .9 };
}
/* n dagen van deze persoon */
function leef(m, n) {
  const D = {}, { e, p } = m; let st = 0, g = {};
  for (let i = 0; i < n; i++) {
    const d = A.add(BEGIN, i), golf = (k, per) => m.golf ? .25 * Math.sin(i / 365 * 6.28 * per + m.f[k]) : 0, dr = golf(0, 1.5), h1 = golf(1, 1), h2 = golf(2, 2), vrij = A.wd(d) > 4;
    const x = { alc: kans(p.alc + (A.wd(d) === 4 || A.wd(d) === 5 ? .25 : 0) + h2 / 2), soc: kans(p.soc + (vrij ? .2 : 0) + h1 / 2), out: kans(p.out + h2 / 2), mv: kans(p.mv + h1 / 2), laat: kans(p.laat + (vrij ? .15 : 0)), eet: kans(p.eet), sn: kans(p.sn), caf: kans(p.caf), scr: kans(p.scr), werk: !vrij && kans(.9), mig: kans(.1) };
    st = m.taai * st + Math.sqrt(1 - m.taai ** 2) * .55 * G();
    x.sleep = vijf(3.4 + .8 * G() + dr + (g.alc ? e.alcS : 0) + (x.laat ? e.latSl : 0) + (g.tens > 3 ? e.spSl : 0) + (g.mv ? e.mvSl : 0) + (g.caf ? e.cafSl : 0) + (g.scr ? e.scrSl : 0) + (x.mig ? e.migSl : 0));
    const goed = x.sleep > 3;
    x.tens = vijf(2.6 + .8 * G() - dr - st * .4 + (goed ? e.slP : 0) + (x.werk ? e.werkP : 0));
    x.energy = vijf(3.2 + .7 * G() + dr + st * .5 + (goed ? e.slE : 0) + (g.alc ? e.alcE : 0) + (x.mv ? e.mvE : 0) + (g.eet ? e.eetE : 0) + (g.sn ? e.snE : 0) + (x.werk ? e.werkE : 0));
    x.mood = vijf(3.5 + .5 * G() + dr + st + (goed ? e.slS : 0) + (x.soc ? e.socS : 0) + (x.out ? e.outS : 0) + (x.mv ? e.mvS : 0));
    g = x; if (kans(.08)) continue;
    D[d] = { d, vk: true, sleep: x.sleep, energy: x.energy, mood: x.mood, tens: x.tens, work: x.werk ? 3 : 1, bed: x.laat ? 3 : 2, snack: x.sn ? 3 : 1, food: { veg: x.eet ? 3 : 1, prot: true, ...(x.eet ? { frt: true, gra: true } : {}) },
      ...(x.mv ? { mv: [{ t: 'Wandelen', min: 30, z: 3 + 2 * Math.floor(R() * 3) }] } : { rest: true }),
      tag: [...(x.alc ? ['Alcohol'] : []), ...(x.soc ? ['Tijd met anderen'] : []), ...(x.out ? ['Buiten geweest'] : [])], x: { ...(x.caf ? { caf: true } : {}), ...(x.scr ? { screen: true } : {}), ...(x.mig ? { mig: 2 } : {}) } };
  }
  return D;
}
A.S.weeks = {}; A.S.conf = { parts: { mig: [['2025-01-01']], caf: [['2025-01-01']], screen: [['2025-01-01']] } };
const zet = D => { A.S.days = D; A.vers(); };
const vak = {}, ziet = {}, fout = {}; let mis = 0;
for (let i = 0; i < N; i++) {
  const m = mens(i), W = {};
  for (let j = 0; j < 12; j++) { zet(leef(m, 365)); for (const x of A.verbanden(true, A.add(BEGIN, 364)).G) (W[x.vraag + x.w] ??= []).push(x.a - x.b); }
  const echt = Object.fromEntries(Object.entries(W).map(([k, l]) => [k, l.reduce((a, b) => a + b, 0) / l.length]));
  zet(leef(m, 365));
  for (const n of KIJK) {
    const l = A.verbanden(true, A.add(BEGIN, n - 1), 4).G; let top = 0, topF = 0;
    for (const x of l) {
      const w = echt[x.vraag + x.w]; if (w == null) { mis++; continue; }
      const goed = Math.sign(x.a - x.b) * w >= (x.p ? .03 : .1), b = Math.min(9, Math.floor(x.k * 10)), q = (vak[n] ??= {})[b] ??= [0, 0, 0]; q[0]++; q[1] += goed; q[2] += x.k;
      if (x.k >= .6) { top++; if (!goed) topF++; }
    }
    ziet[n] = (ziet[n] || 0) + (top > 0); (fout[n] ??= [0, 0])[0] += top; fout[n][1] += topF;
  }
}
const pc = (a, b) => b ? Math.round(100 * a / b) + '%' : '';
console.log(`${N} mensen. Echte verbanden: ${pc(DEEL, 1)}, grootte ${TAU}`);
console.log('dagen | ziet iets vanaf 60% | gemiddeld aantal | daarvan klopt');
for (const n of KIJK) console.log(`${String(n).padStart(5)} | ${pc(ziet[n], N)} | ${(fout[n][0] / N).toFixed(1)} | ${pc(fout[n][0] - fout[n][1], fout[n][0])}`);
console.log('wat de app zegt | wat echt klopt (aantal)');
for (let b = 0; b < 10; b++) { const t = [0, 0, 0], v = [0, 0, 0]; for (const n of KIJK) { const q = vak[n]?.[b]; if (q) (n < 61 ? v : t).forEach((_, i, l) => l[i] += q[i]); } console.log(`eerste 60 dagen: ${pc(v[2], v[0])} -> ${pc(v[1], v[0])} (${v[0]})   later: ${pc(t[2], t[0])} -> ${pc(t[1], t[0])} (${t[0]})`); }
