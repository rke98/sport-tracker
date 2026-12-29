/* Stelt de app de juiste proef voor, en zegt ze bij elke afloop het juiste? Met verzonnen mensen en de echte code uit index.html.
   Gebruik: node tests/proef.js */
const laad = require('./app.js'), A = laad('S,VC,add,today,prfV,prfT,uitsHtml,trialRes,trialDay,tEnd,nextMon,newPlan,hid,wil'), S = A.S;
const T = '2026-12-29'; A.opDag(2026, 12, 29);
let fout = 0; const kijk = (naam, ok, x = '') => { if (!ok) fout++; console.log((ok ? 'goed  ' : 'FOUT  ') + naam + (ok ? '' : '  ' + JSON.stringify(x))); };
const gewoon = { sleep: 4, energy: 3, mood: 4, tens: 2, wak: 1, bed: 3, snack: 3, food: { veg: 2 }, rest: true, vk: true };
const zet = (n, f, conf) => { S.days = {}; S.weeks = {}; S.months = {}; S.conf = conf; for (const k in A.VC) delete A.VC[k]; for (let i = 0; i < n; i++) { const d = A.add(T, -i), x = f(i); if (x) S.days[d] = { d, ...gewoon, ...x }; } A.vers(); };
const aan = (...l) => Object.fromEntries(l.map(k => [k, [['2026-11-01']]])), SL = aan('caf', 'bedscr', 'late');
const voor = (n, f, conf) => { zet(n, f, conf); const x = A.prfV(); return x ? x.t.k + (x.hoe ? '?' : '') : null; };

/* 1. het voorstel */
kijk('slaap: wat het vaakst misgaat', voor(20, i => ({ x: { late: i % 5 > 0, caf: i % 3 === 0 } }), { wil: 'sleep', parts: SL }) === 'late');
kijk('slaap: lukt alles al, dan geen voorstel', voor(20, () => ({ x: {} }), { wil: 'sleep', parts: SL }) === null);
kijk('alcohol wel voor wie het vaak aantikt', voor(20, i => ({ tag: i % 5 ? ['Alcohol'] : undefined }), { wil: 'sleep', parts: SL }) === 'alc');
zet(20, () => ({}), { wil: 'sleep', parts: SL }); kijk('alcohol staat niet in de lijst voor wie het nooit aantikt', !A.prfT().some(t => t.k === 'alc'));
kijk('energie: snacks', voor(20, () => ({ bed: 1 }), { wil: 'energy' }) === 'snack');
kijk('energie met wisselende diensten: niet de bedtijd', voor(20, () => ({ snack: 1 }), { wil: 'energy', parts: aan('dienst') }) === null);
kijk('stemming: naar buiten', voor(20, i => ({ rest: undefined, mv: [{ t: 'Wandelen', min: 30, z: 5 }] }), { wil: 'mood', parts: aan('screen') }) === 'out');
kijk('spanning, nog geen gegevens: vraagt hoe vaak', voor(20, () => ({}), { wil: 'tens' }) === 'calm?');
kijk('spanning, bijna nooit', voor(20, () => ({}), { wil: 'tens', hoe: { calm: 1 } }) === 'calm');
kijk('spanning, bijna altijd', voor(20, () => ({}), { wil: 'tens', hoe: { calm: 3 } }) === null);
kijk('zelf uitgezet: niet voorgesteld', voor(20, () => ({}), { wil: 'tens', parts: { calm: [['2026-11-01', '2026-11-20']] } }) === null);
for (const [n, c] of [['zonder vraag', {}], ['even geen doelen', { wil: 'tens', hoe: { calm: 1 }, rust: true }], ['met medicatie', { wil: 'tens', hoe: { calm: 1 }, parts: aan('pill') }], ['tijdens een stap', { wil: 'tens', hoe: { calm: 1 }, step: { k: 'out', y: 'mood', n: 4, r: .3, start: '2026-12-20', ronde: 1 } }]]) kijk('geen voorstel ' + n, voor(20, () => ({}), c) === null);
kijk('geen voorstel in een zware tijd', voor(40, () => ({ mood: 2, energy: 2, sleep: 2, tens: 4 }), { wil: 'tens', hoe: { calm: 1 } }) === null);

/* 2. de uitslag: elke afloop zegt wat er is, en niet meer */
const st = '2026-11-16', plan = 'aabbabbaabab'.repeat(4).slice(0, 42);
const uit = (eff, vol, trouw) => { zet(0, () => null, { wil: 'sleep', parts: SL }); for (let i = 0; i < 43; i++) { if (i * 7 % 10 >= vol * 10) continue; const a = plan[i] === 'a', v = i && plan[i - 1] === 'a', d = A.add(st, i); S.days[d] = { d, ...gewoon, sleep: Math.max(1, Math.min(5, 2 + i * 5 % 3 + (v ? eff : 0))), x: (trouw ? !a : i % 6 === 0) ? { caf: true } : {} }; } const v = S.conf.trial = { k: 'caf', start: st, plan }; A.vers(); return A.uitsHtml(v).replace(/<[^>]+>/g, ' '); };
for (const [n, t, moet, niet] of [['beter', uit(1.4, 1, 1), /Je sliep beter op je proefdagen/, /Geen duidelijk/], ['minder', uit(-1.4, 1, 1), /Je sliep minder goed op je proefdagen/, /Ermee doorgaan/], ['geen verschil', uit(0, 1, 1), /Geen duidelijk verschil[^]*klein verschil kan deze proef gemist hebben/, /beter|minder goed/], ['te weinig dagen', uit(1.4, .4, 1), /Te weinig dagen/, /gemiddeld/], ['te gelijk', uit(1.4, 1, 0), /te veel op elkaar/, /gemiddeld/]]) {
  kijk('uitslag ' + n, moet.test(t) && !niet.test(t), t); kijk('uitslag ' + n + ': niets doen kan altijd', /Iets anders testen[^]*Niets doen/.test(t)); }

/* 3. een lopende proef verklapt niets */
zet(20, () => ({}), { wil: 'sleep', parts: SL, trial: { k: 'caf', start: '2026-12-21', plan } }); kijk('de hoofdvraag is verborgen, en je eigen vraag zwijgt', A.hid() === 'sleep' && A.wil() === null);
kijk('Vandaag zegt elke dag wat te doen', /Vandaag:[^]*Morgen:/.test(A.trialDay(T)));
S.conf.trial = { k: 'caf', start: '2027-01-04', plan }; A.vers(); kijk('voor de start: wanneer ze begint', /4 januari/.test(A.trialDay(T)));
kijk('start op maandag, per 4 dagen 2 en 2', A.nextMon() === '2027-01-04' && [1, 2, 3, 4, 5].every(() => A.newPlan(4, true).match(/.{4}/g).every(b => [...b].sort().join('') === 'aabb')));
console.log(fout ? fout + ' fout' : 'Alles klopt'); process.exitCode = fout ? 1 : 0;
