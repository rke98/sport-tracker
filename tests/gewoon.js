/* Een vergeten dag die je een gewone dag noemt (gw), mag nergens iets veranderen: geen cijfer, geen verband, geen signaal, geen proef, geen rapport.
   Gebruik: node tests/gewoon.js */
const laad = require('./app.js'), { toeval } = laad;
const A = laad('S,add,today,dDone,Q,U,verbanden,links,indruk,signals,zwaar,weekG,weekZ,rep,rapInfo,opdracht,bestand,jaar,trialRes,proefK,stapKies,tcL,begin,eerst,valtStil,wegW,bloem,hoeD,csv,isGw,set,VC,gatD'), S = A.S;
const T = '2026-12-31'; A.opDag(2026, 12, 31);
let fout = 0; const kijk = (n, ok, x = '') => { if (!ok) fout++; console.log((ok ? 'goed  ' : 'FOUT  ') + n + (ok ? '' : '  ' + x)); };
const klem = v => Math.max(1, Math.min(5, Math.round(v)));
/* 300 dagen, 10 ervan vergeten: 2 in de proef, 1 gisteren, en 1 net voor een dag die wel ingevuld is */
const GAT = [1, 4, 11, 19, 23, 40, 77, 120, 200, 260];
function mens(zaad, gw, n = 300) {
  const { R, G } = toeval(zaad); let e = 0; S.days = {}; S.months = {}; S.weeks = {}; for (const k in A.VC) delete A.VC[k];
  S.conf = { seen: true, wil: 'energy', step: null, trial: { k: 'out', start: A.add(T, -31), plan: 'abbaabbaabbaabbaabbaabbaabba'.slice(0, 28), pd: true } };
  for (let i = n - 1; i >= 0; i--) {
    const d = A.add(T, -i), bui = R() < .5, mv = R() < .5, caf = R() < .4; e = .4 * e + .6 * G();
    const x = { d, vk: true, sleep: klem(3.4 - .6 * caf + .5 * e + .5 * G()), energy: klem(3 + .8 * mv + .5 * e + .5 * G()), mood: klem(3.2 + .7 * bui + .5 * e + .5 * G()), tens: klem(2.6 - .5 * e + .6 * G()), tb: '23:15', tu: '07:00', bed: 2, wak: 1, work: R() < .7 ? 3 : 1, food: { veg: 1 + Math.floor(R() * 3) }, snack: 1 + Math.floor(R() * 3), x: caf ? { caf: true } : {}, ...(bui && { tag: ['Buiten geweest'] }), ...(mv ? { mv: [{ t: 'Wandelen', min: 40, z: 5 }] } : { rest: true }) };
    if (!GAT.includes(i)) S.days[d] = x; else if (gw) S.days[d] = { d, vk: false, gw: true };
  }
  A.vers();
}
/* alles wat de app uitrekent, in 1 tekst */
const alles = () => { const o = {}, p = (k, f) => { o[k] = JSON.stringify(f()) ?? 'niets'; };
  p('dagen die meetellen', () => Object.keys(A.Q())); p('verbanden', () => A.verbanden(true, T, 4)); p('duidelijke verbanden', () => A.links()); p('eerste indrukken', () => A.indruk()); p('signalen', () => A.signals()); p('zware tijd', () => A.zwaar());
  for (const w of ['2026-12-28', '2026-12-21', '2026-12-14', '2026-10-12']) p('weekrapport ' + w, () => { const g = A.weekG(w); return [g, g && A.weekZ(g), A.rep(w)]; });
  p('je jaar', () => A.jaar()); p('de proef', () => { const { t, ...r } = A.trialRes(S.conf.trial); return r; }); p('hoe vaak lukt het nu', () => A.proefK({ need: 'out', ok: () => 1 })); p('een stap', () => A.stapKies()); p('testcijfers', () => A.tcL()); p('kaart van de eerste weken', () => A.begin(T)); p('eerst op Vandaag', () => A.eerst(T)); p('stilgevallen', () => [A.valtStil(), A.wegW()]);
  p('tekst voor AI', () => { const b = A.bestand(true); return [b, A.opdracht(b)]; }); p('dagen ingevuld', () => Array.from({ length: 300 }, (_, i) => A.dDone(A.add(T, -i))));
  return o; };
for (const [naam, n] of [['10 maanden', 300], ['de eerste 2 weken', 13]]) for (const z of [1, 2, 3]) { mens(z, false, n); const a = alles(); mens(z, true, n); const aantal = Object.values(S.days).filter(A.isGw).length, b = alles(), anders = Object.keys(a).filter(k => a[k] !== b[k]);
  kijk(`${naam}, mens ${z}: ${aantal} gewone dagen veranderen niets aan ${Object.keys(a).length} uitkomsten`, !anders.length && aantal === (n > 200 ? 10 : 3), anders.join(', ')); }
/* de test moet wel iets kunnen zien: 1 echte dag erbij verandert veel */
{ mens(1, false); const a = alles(); S.days[A.add(T, -4)] = { d: A.add(T, -4), vk: true, sleep: 1, energy: 1, mood: 1, tens: 5, rest: true, food: { veg: 1 } }; A.vers(); const b = alles(); kijk('een echte dag verandert wel iets', Object.keys(a).filter(k => a[k] !== b[k]).length > 4); }
/* het merkteken */
{ mens(1, true); const d = A.add(T, -1); kijk('de bloem en de tekst zeggen een gewone dag', /--gw/.test(A.bloem(d)) && /gewone dag/i.test(A.hoeD(d)), A.hoeD(d)); kijk('een lege dag blijft leeg', !/--gw/.test(A.bloem(A.add(T, -400))));
  A.set('d.energy', 4, d); kijk('toch invullen haalt het merkteken weg', S.days[d].gw === undefined && S.days[d].energy === 4 && A.dDone(d) === 1);
  S.days[d] = { d, gw: true, mood: 4, tens: 2 }; A.vers(); kijk('merkteken en antwoorden samen (uit een backup): je antwoorden tellen', A.dDone(d) === 1); }
console.log(fout ? fout + ' fout' : 'Alles klopt'); process.exitCode = fout ? 1 : 0;
