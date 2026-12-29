/* Ziet de app dat het lang slecht gaat, en zwijgt ze als dat niet zo is? Met verzonnen mensen en de echte code uit index.html.
   Gebruik: node tests/zwaar.js */
const laad = require('./app.js'), { toeval } = laad, A = laad('S,zwaar,zwT,add,today,laagHtml'), S = A.S;
const T = '2026-12-31'; A.opDag(2026, 12, 31);
const klem = v => Math.max(1, Math.min(5, Math.round(v)));
/* maak(n, f): de laatste n dagen, f krijgt hoeveel dagen geleden het was en geeft de dag, of niets */
const maak = (n, f) => { S.days = {}; S.weeks = {}; S.months = {}; S.conf = {}; for (let i = n - 1; i >= 0; i--) { const d = A.add(T, -i), x = f(i); if (x) S.days[d] = { d, vk: true, rest: true, ...x }; } A.vers(); return A.zwaar().map(z => z.k); };
const gewoon = { sleep: 4, energy: 3, mood: 4, tens: 2, wak: 1 };
let fout = 0; const kijk = (naam, is, moet) => { const ok = is.join() === moet.join(); if (!ok) fout++; console.log((ok ? 'goed  ' : 'FOUT  ') + naam + ': ' + (is.join(', ') || 'geen melding') + (ok ? '' : ', verwacht ' + (moet.join(', ') || 'geen melding'))); };

/* 1. iemand die 4 weken laag zit */
kijk('4 weken alles laag', maak(28, () => ({ sleep: 2, energy: 2, mood: 2, tens: 4, wak: 1 })), ['mood', 'energy', 'sleep', 'tens']);
if (!/huisarts/.test(A.laagHtml())) { fout++; console.log('FOUT  de huisarts staat er niet bij'); }
for (const [k, v] of [['mood', 2], ['energy', 2], ['sleep', 2], ['tens', 4]]) kijk('12 weken gewoon, dan 4 weken alleen ' + k + ' slecht', maak(112, i => ({ ...gewoon, ...(i < 28 && { [k]: v }) })), [k]);
kijk('12 weken vaak lang wakker', maak(84, i => ({ ...gewoon, wak: i % 2 ? 3 : 1 })), ['wak']);
kijk('was 4 weken laag, laatste 2 weken weer goed', maak(42, i => ({ ...gewoon, mood: i < 14 ? 4 : 2 })), []);

/* 2. iemand die normaal schommelt */
kijk('elke dag gewoon', maak(120, () => gewoon), []);
{ const N = 300; let n = 0; for (let j = 0; j < N; j++) { const { G } = toeval(j + 1); let e = 0; if (maak(120, () => { e = .4 * e + .8 * G(); return { sleep: klem(3.5 + e + .5 * G()), energy: klem(3.3 + e + .5 * G()), mood: klem(3.6 + e + .4 * G()), tens: klem(2.4 - e + .5 * G()), wak: klem(1.6 + .6 * G()) }; }).length) n++; }
  const p = n / N * 100; if (p > 5) fout++; console.log((p > 5 ? 'FOUT  ' : 'goed  ') + 'normaal schommelen, ' + N + ' mensen: ' + p.toFixed(1) + '% krijgt vandaag een melding'); }

/* 3. iemand die stopt met invullen */
kijk('stopt en was laag: 5 van de laatste 14 dagen, 4 keer laag', maak(70, i => i > 13 ? gewoon : [1, 4, 7, 10, 13].includes(i) ? { ...gewoon, mood: i === 7 ? 3 : 2 } : null), ['mood']);
kijk('stopt en was gewoon', maak(70, i => i > 13 ? gewoon : [1, 4, 7, 10, 13].includes(i) ? gewoon : null), []);
kijk('vult al 3 weken niets meer in', maak(70, i => i > 20 ? gewoon : null), []);

/* 4. oude antwoorden op de vragenlijst van vroeger geven geen melding meer, en geen fout */
maak(28, () => gewoon); S.months['2026-12'] = { d: '2026-12-01', who: { a: 0, b: 0, c: 1, d: 0, e: 0, on: '2026-12-28' } }; A.vers(); kijk('oude score van 4 op 100, dagen gewoon', A.zwaar().map(z => z.k), []);

console.log(fout ? fout + ' fout' : 'Alles klopt'); process.exitCode = fout ? 1 : 0;
