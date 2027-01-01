/* Verzonnen mensen voor tests/regels.js. Elk soort mens zit in een andere situatie, want daar zaten tot nu toe de fouten: veel rust, weinig invullen, ziek, midden in een proef.
   Toeval is elke keer hetzelfde, dus een fout die je ziet, kan je opnieuw oproepen met dezelfde naam. */
const { toeval } = require('./app.js');
const klem = v => Math.max(1, Math.min(5, Math.round(v))), ALT = [['2020-01-01']];
/* kans per dag: in (vult in), mv (beweegt), ziek, vrt (gevarieerd eten); g: hoe goed het gaat; n: hoeveel dagen; conf: instellingen; f: nog iets aan een dag veranderen */
const SOORT = {
  gewoon: { n: 420, in: .93, mv: .5, conf: { wil: 'energy' } },
  rust: { n: 120, in: .95, mv: .06 },
  sportief: { n: 200, in: .95, mv: .97, zwaarder: 1, conf: { goal: 4, parts: { split: ALT, weight: ALT, body: ALT, photo: ALT } } },
  slordig: { n: 260, in: .45, mv: .4, conf: { goal: 3 } },
  losse_vragen: { n: 150, in: .9, mv: .4, half: .5 },
  zwaar: { n: 200, in: .8, mv: .2, g: -1.6, conf: { wil: 'mood' } },
  zakt: { n: 160, in: .95, mv: .8, zakt: 1 },
  goed: { n: 160, in: .95, mv: .5, g: 1.6, conf: { wil: 'sleep' } },
  ziek: { n: 120, in: .9, mv: .15, ziek: .4 },
  nacht: { n: 200, in: .9, mv: .4, nacht: 1, conf: { parts: { dienst: ALT } } },
  nieuw: { n: 14, in: 1, mv: .5, conf: { wil: 'tens' } },
  nieuw_zonder_vraag: { n: 14, in: 1, mv: .5 },
  pas_begonnen: { n: 5, in: 1, mv: .3, conf: { wil: 'energy' } },
  eerste_dag: { n: 1, in: 1, mv: 0 },
  net_open: { n: 1, in: 0, mv: 0 },
  week_oud: { n: 7, in: .9, mv: .3, conf: { wil: 'mood' } },
  ochtend: { n: 100, in: .95, mv: .4, conf: { inv: 2, wil: 'sleep' }, uur: 8 },
  pauze: { n: 200, in: .95, mv: .5, weg: 12 },
  weinig_aan: { n: 200, in: .95, mv: .5, conf: { parts: Object.fromEntries(['mv', 'eat', 'snack', 'note', 'theme', 'keep', 'work', 'bed', 'soc', 'out', 'alc', 'aims', 'step', 'guess', 'groot', 'pijn'].map(k => [k, [['2020-01-01', '2026-06-01']]])) } },
  alles_aan: { n: 300, in: .95, mv: .5, alles: 1, conf: { wil: 'mood', parts: Object.fromEntries('dienst split weight body photo zorg laatst water sore praat vlot smoke caf late bedscr nap screen calm mig head gut alg worry panic conc cyc pill supp talk fun hobby fam row alone eigen1'.split(' ').map(k => [k, ALT])) } },
  geen_doelen: { n: 200, in: .95, mv: .2, conf: { rust: true } },
  eet_niet: { n: 150, in: .95, mv: .5, conf: { nee: ['fish', 'red', 'gra'] } },
  proef_slaap: { n: 200, in: .95, mv: .5, proef: 'caf', conf: { wil: 'sleep', parts: { caf: ALT } } },
  proef_energie: { n: 200, in: .95, mv: .5, proef: 'snack', conf: { wil: 'energy' } },
  proef_spanning: { n: 200, in: .95, mv: .5, proef: 'calm', conf: { wil: 'tens', parts: { calm: ALT } } },
  proef_stemming: { n: 200, in: .95, mv: .5, g: .8, proef: 'out' },
  proef_week: { n: 200, in: .95, mv: .5, proef: 'mv', perWeek: 1 },
  stap: { n: 200, in: .95, mv: .45, stap: 1 },
  afgevallen: { n: 200, in: .95, mv: .3, valt: 1, conf: { parts: { weight: ALT } } },
};
const dagen = (a, n) => { const d = new Date(a + 'T12:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
/* GEHEIM: deze woorden schreef iemand zelf. Ze mogen nooit mee zonder dagboek, en nooit als opmaak op het scherm komen */
const GEHEIM = '<b>geheimpje</b>';
function mens(naam, zaad, T) {
  const s = SOORT[naam], { R, G } = toeval(zaad * 1009 + [...naam].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)), S = { days: {}, weeks: {}, months: {}, conf: { seen: true, hq: 1, ...JSON.parse(JSON.stringify(s.conf || {})) } }, parts = s.conf?.parts || {}; let e = 0;
  const eigen = s.alles || R() < .3; if (eigen) S.conf.own = [{ id: 'eigen1', t: 'Eigen ' + GEHEIM }], S.conf.parts = { ...S.conf.parts, eigen1: ALT };
  for (let i = s.n - 1; i >= 0; i--) {
    const d = dagen(T, -i), wd = (new Date(d + 'T12:00').getDay() + 6) % 7; e = .5 * e + .6 * G(); if (s.weg && i < s.weg && i > 0 || R() > s.in || !i && R() < .4) continue;
    const g = (s.g || 0) - (s.zakt && i < 14 ? 2 : 0), ziek = R() < (s.ziek || .03), nacht = s.nacht && R() < .4, x = { d, vk: R() < .95 }, v = (b, r = 1) => klem(b + r * (g + .7 * e + .7 * G())), tik = k => R() < .35;
    x.sleep = v(3.3); if (!s.half || R() > s.half) { x.energy = v(3.1); x.mood = v(3.4); x.tens = v(2.7, -1); }
    if (R() < .8) { const u = nacht ? 8 : 22 + Math.floor(R() * 3), m = R() < .5 ? '00' : '30'; x.tb = String(u % 24).padStart(2, '0') + ':' + m; x.tu = nacht ? '15:30' : '0' + (6 + Math.floor(R() * 3)) + ':15'; /* zoals de app het zelf doet: tot 23:00, tot middernacht, later */ x.bed = nacht || u * 60 + +m <= 1380 ? 1 : u * 60 + +m <= 1440 ? 2 : 3; /* wie goed sliep, lag niet lang wakker. Was dit los toeval, dan lag bijna iedereen al maanden wakker, en dan zwijgt de app over raad en proeven: die werden zo nooit getest */ x.wak = Math.max(1, Math.min(4, 5 - x.sleep - (R() < .5) + (R() < .2))); }
    if (!s.half || R() > s.half) { const b = R() < (s.zakt && i < 14 ? .1 : s.mv) && !ziek; if (b) x.mv = Array.from({ length: R() < .15 ? 2 : 1 }, () => ({ t: ['Wandelen', 'Hardlopen', 'Kracht', 'Fietsen', 'Yoga'][Math.floor(R() * 5)], min: [15, 30, 45, 60, 90][Math.floor(R() * 5)], z: [3, 5, 7, 9][Math.min(3, Math.floor(R() * 3) + (s.zwaarder || 0))] })); else if (R() < .9) x.rest = true; }
    for (const m of x.mv || []) if (m.t === 'Kracht' && parts.split) { delete m.t; m.m = [['Rug', 'Biceps'], ['Borst'], ['Benen']][Math.floor(R() * 3)]; m.t = m.m.join(' en '); m.p = 1 + Math.floor(R() * 3); }
    if (!s.half || R() > s.half) { x.food = { veg: 1 + Math.floor(R() * 3) }; for (const [k, p] of [['frt', .6], ['gra', .6], ['nut', .3], ['leg', .2], ['fish', .2], ['prot', .7], ['red', .2], ['proc', .2], ['fast', .12]]) if (R() < p) x.food[k] = true; x.snack = 1 + Math.floor(R() * 3); }
    x.work = wd > 4 ? 1 : R() < .15 ? 2 : 3; if (s.nacht && x.work > 1) x.dienst = nacht ? 3 : 1 + Math.floor(R() * 2);
    const tag = [...(ziek ? ['Ziek'] : []), ...['Alcohol', 'Tijd met anderen', 'Buiten geweest', ...(s.alles ? ['Spierpijn', 'Genoeg water', 'Pijn'] : [])].filter(tik)]; if (tag.length) x.tag = tag; if (tag.includes('Alcohol')) x.glas = 1 + Math.floor(R() * 3); if (tag.includes('Tijd met anderen')) x.con = 1 + Math.floor(R() * 3);
    const X = Object.keys(S.conf.parts || {}).filter(k => S.conf.parts[k] === ALT && !['dienst', 'split', 'weight', 'body', 'photo', 'zorg', 'laatst', 'water', 'sore', 'praat', 'vlot'].includes(k) && R() < .3); if (X.length) x.x = Object.fromEntries(X.map(k => [k, ['smoke', 'mig', 'head', 'cyc'].includes(k) ? 1 + Math.floor(R() * 3) : true]));
    if (R() < .3) x.note = `Dagboek ${GEHEIM} van ${d}.`; if (R() < .1) x.keep = 'Onthoud ' + GEHEIM; if (R() < .1) x.th = ['other'], x.tho = 'Bezig met ' + GEHEIM;
    S.days[d] = x; if (wd === 6 && R() < .7) { const w = dagen(d, -6), W = S.weeks[w] = {}; if (R() < .8) W.guess = { mood: v(3.3), tens: v(2.7), sleep: v(3.3) }; if (parts.weight) W.weight = s.valt ? 80 - 9 * Math.max(0, 1 - i / 80) : 78 + Math.round(G() * 10) / 10; if (parts.praat) W.nood = { a: 1 + Math.floor(R() * 3), c: 1 + Math.floor(R() * 3), r: 1 + Math.floor(R() * 3) }, W.gaf = 'Gaf ' + GEHEIM, W.nam = 'Kostte ' + GEHEIM; }
  }
  if (s.n > 60 && !s.conf?.rust) S.conf.aims = [{ id: 'doel1', t: 'Doel ' + GEHEIM, s: 'Stap ' + GEHEIM, start: dagen(T, -50) }];
  if (s.n > 100) S.conf.groot = [{ id: 'groot1', t: 'Groot ' + GEHEIM, d: dagen(T, -40) }], S.conf.ik = 'Over mij ' + GEHEIM, S.conf.mee = [{ d: dagen(T, -30), t: 'Mee ' + GEHEIM }];
  if (s.alles) S.conf.zorg = [{ id: 'zorg1', t: 'Zorg ' + GEHEIM, d: dagen(T, -30), op: dagen(T, -3), uit: 2, hoe: 1, on: dagen(T, -3) }, { id: 'zorg2', t: 'Zorg ' + GEHEIM, d: dagen(T, -10), op: dagen(T, 4) }], S.conf.keer = [{ id: 'keer1', t: 'Keer ' + GEHEIM, l: [dagen(T, -100), dagen(T, -20)] }];
  if (s.proef) { let st = dagen(T, -17); while (new Date(st + 'T12:00').getDay() !== 1) st = dagen(st, 1); S.conf.trial = { k: s.proef, start: st, plan: s.perWeek ? 'ABBAAB' : 'abbabaabbaababbaabbaabbabaab' }; }
  if (s.stap) S.conf.step = { k: 'mv', y: 'energy', n: 4, r: .4, start: dagen(T, -16), ronde: 1 }, S.conf.steps = [{ k: 'eat', y: 'energy', n: 4, r: .71, start: dagen(T, -60), end: dagen(T, -33), did: 3.2 }];
  return S;
}
module.exports = { SOORT, mens, dagen, GEHEIM };
