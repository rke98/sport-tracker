/* Elke fout die iemand ooit vond, als vast geval. Vind je er een bij, zet ze hier dan onderaan. Zo komt ze niet ongemerkt terug.
   Algemene regels staan in tests/regels.js, hier staan de precieze gevallen. Gebruik: node tests/fouten.js */
const laad = require('./app.js'), A = laad('S,U,VC,add,foods,tip,trialDay,newPlan,jStap,jaarHtml,weekG,weekZ,loadHtml,mrep,stapHtml,hist,bloem,boeket,blad,bew,V,lijfRij,bestand,VERSIE,uitsHtml,jaarT,jaar,freqL,zwaar,linksHtml,tEnd,gatD,wegW,today,dDone,zoek,V,csv,gezien,sigK,nSig,urenH,inBed,openV,dagK,freqHtml,set'), S = A.S, T = '2026-12-30';
let fout = 0; const kijk = (n, ok, x = '') => { if (!ok) fout++; console.log((ok ? 'goed  ' : 'FOUT  ') + n + (ok ? '' : '  ' + String(JSON.stringify(x)).slice(0, 300))); };
/* begin: een lege app op woensdag 30 december. vers: na elke verandering aan je dagen */
const vers = () => { for (const k in A.VC) delete A.VC[k]; A.vers(); }, begin = (conf = {}, dag = [2026, 12, 30]) => { S.days = {}; S.weeks = {}; S.months = {}; S.conf = { seen: true, ...conf }; Object.assign(A.U, { tab: 'dag', d: null, w: null, m: null, jr: '' }); A.opDag(...dag); vers(); };
const dag = (o = {}) => ({ sleep: 3, energy: 3, mood: 3, tens: 3, vk: true, rest: true, food: { veg: 3, frt: true, gra: true, prot: true }, ...o }), vul = (van, n, f = () => ({})) => { for (let i = 0; i < n; i++) S.days[A.add(van, i)] = { d: A.add(van, i), ...dag(f(i)) }; vers(); }, blauw = d => /fill="var\(--c4\)"/.test(A.bloem(d));
const loop = { rest: undefined, mv: [{ t: 'Wandelen', min: 60, z: 5 }] };

/* 1 januari 2027, punt 75: de blaadjes */
begin(); vul(T, 1); kijk('een rustdag geeft geen blauw blad', !blauw(T)); vul(T, 1, () => loop); kijk('bewogen wel', blauw(T));
kijk('fastfood maakt het blad van eten kleiner', A.blad('eat', { food: { veg: 3, frt: true, fast: true } }) < A.blad('eat', { food: { veg: 3, frt: true } }));

/* 1 januari 2027, punt 76: de logica */
begin(); vul('2026-12-25', 5, i => i ? {} : { food: { veg: 3, fast: true } }); const eet = () => A.foods(Object.values(S.days)).some(x => x.k === 'fast' && x.s === 'less'); kijk('1 keer fastfood is niet te veel', !eet()); S.days['2026-12-26'].food.fast = true; vers(); kijk('2 keer wel', eet());
begin(); vul('2026-12-27', 4); kijk('geen wandeling op een rustdag', !/wandeling/.test(A.tip()), A.tip()); delete S.days[T].rest; vers(); kijk('wel als bewegen nog open is', /wandeling/.test(A.tip()), A.tip());
begin({ trial: { k: 'mv', start: '2026-12-21', plan: A.newPlan(4, true) } }); { const g = A.trialDay('2026-12-28'), v = A.trialDay(T); kijk('een proef zegt op een vorige dag Die dag', /Die dag/.test(g) && !/Vandaag:|Morgen:/.test(g), g); kijk('en vandaag Vandaag en Morgen', /Vandaag:[^]*Morgen:/.test(v), v); }
for (const [van, did, w] of [[5 / 7, 3, /van 5 naar 3/], [3 / 7, 3.2, /bleef rond 3/], [2.6 / 7, 3.1, /bleef rond 3/], [2 / 7, 4, /van 2 naar 4/]]) { begin({ steps: [{ k: 'mv', y: 'energy', n: 3, r: van, start: '2026-10-01', end: '2026-10-28', did }] }); const h = A.jStap('2026-01-01', '2026-12-31'); kijk('een stap: ' + w.source, w.test(h), h); }
begin(); vul('2026-12-21', 7); { const w = A.weekG('2026-12-21'); kijk('een week die loopt heet tot nu toe', /Tot nu toe/.test(A.weekZ(w, true)) && /Dit was/.test(A.weekZ(w))); }
begin(); vul(A.add(T, -69), 70, () => loop); kijk('de zwaarte van een oude week gaat over die week', /Deze week was/.test(A.loadHtml('2026-12-14')) && /De vorige week was/.test(A.loadHtml('2026-12-28')));
begin(); for (let m = 1; m < 5; m++) vul(`2025-0${m}-01`, 24); { const h = A.jaarHtml(); kijk('te weinig maanden is niet hetzelfde als gelijk', /te weinig maanden/.test(h) && !/sprong eruit/.test(h)); A.U.jr = '2025'; vers(); kijk('4 gelijke maanden: geen maand sprong eruit', /Geen maand sprong eruit/.test(A.jaarHtml())); }
begin({ parts: { weight: [['2026-01-01']] } }); vul(A.add(T, -27), 28, () => ({ food: { veg: 1, prot: true } })); ['2026-10-05', '2026-10-12', '2026-11-30', '2026-12-21'].forEach((w, i) => S.weeks[w] = { weight: [80, 80, 74, 73][i] }); vers(); kijk('geen raad over eten of bewegen bij snel afvallen', !A.mrep('2026-12').B.length, A.mrep('2026-12').B); S.weeks = {}; vers(); kijk('anders wel', A.mrep('2026-12').B.length === 2, A.mrep('2026-12').B);
begin({ step: { k: 'mv', y: 'energy', n: 4, r: .3, start: '2026-12-24', ronde: 1 } }); vul(A.add(T, -19), 19); kijk('een stap telt vandaag mee zolang het open is', /Nog 1 dag te gaan/.test(A.stapHtml()), A.stapHtml()); vul(T, 1); kijk('en niet meer als het ingevuld is', !/te gaan/.test(A.stapHtml()), A.stapHtml());
{ const maanden = () => { for (let m = 7; m < 13; m++) vul(`2026-${String(m).padStart(2, '0')}-01`, 28, i => { const e = m === 12 ? 1 + (i + 1) % 2 : 3 + (i + 1) % 3; return { mood: e, energy: e, tens: 6 - e }; }); }; begin(); maanden(); kijk('een maand die loopt is tot nu toe je zwaarste', /December is tot nu toe je zwaarste maand/.test(A.jaarHtml())); begin({}, [2027, 1, 15]); maanden(); kijk('een maand die voorbij is was je zwaarste', /December was je zwaarste maand/.test(A.jaarHtml())); }
begin({}, [2027, 1, 15]); S.weeks = { '2026-11-16': { weight: 85 }, '2026-11-30': { weight: 84 } }; vers(); kijk('een oude maand toont geen gewicht van daarna', A.hist('weeks', 'weight', '2026-11').length === 1 && A.hist('weeks', 'weight', '2027-01').length === 2);

/* 1 januari 2027, punt 78: gevonden door tests/regels.js */
begin({ parts: { split: [['2026-01-01']] } }); vul(A.add(T, -4), 3, () => ({ rest: undefined, mv: [{ t: 'Benen', m: ['Benen'], min: 30, z: 5 }] })); A.U.d = A.add(T, -1); { const h = (A.U.blk = 'mv', A.V.dag()); kijk('spiergroepen: op een vorige dag staat geen gisteren', /1 dag</.test(h) && !/gisteren/.test(h), h.slice(0, 900)); A.U.d = null; A.U.blk = null; }
begin(); vul('2026-11-01', 28, i => i % 7 ? {} : loop); kijk('gemiddeld 1 dag per week, niet 1 dagen', /gemiddeld 1 dag per week/.test(A.mrep('2026-11').B.join()), A.mrep('2026-11').B);
begin(); vul('2026-11-01', 28, () => ({ mood: 1, energy: 1, tens: 5, food: { veg: 1 } })); const bord = () => A.lijfRij('2026-11')[1]; kijk('geen raad over eten na een zware maand', !/Kan vaker|Genoeg groente op/.test(bord())); begin({ rust: true }); vul('2026-11-01', 28, () => ({ food: { veg: 1 } })); kijk('ook niet bij even geen doelen', !/Kan vaker|Genoeg groente op/.test(bord())); S.conf.rust = false; vers(); kijk('anders wel', /Kan vaker/.test(bord()));
begin({ trial: { k: 'caf', start: '2026-12-21', plan: A.newPlan(4, true) }, parts: { caf: [['2026-01-01']] } }); vul(A.add(T, -9), 10, i => i === 9 ? { sleep: 1, rest: undefined } : { sleep: 4 }); kijk('geen woord over je nacht tijdens een proef over slaap', !/mindere nacht/.test(A.tip()), A.tip()); S.conf.trial = null; vers(); kijk('anders wel', /mindere nacht/.test(A.tip()), A.tip());

/* 1 januari 2027, punt 79 en 80: wat ontbrak, en wat de test vond bij wie pas begint */
for (const n of [3, 13, 14]) { begin(); vul(A.add(T, 1 - n), n); Object.assign(A.U, { tab: 'over', ins: 'versl' }); const h = A.V.over(); kijk(`de knop om te kopiëren staat er na ${n} dagen`, /id="copy"/.test(h) && /id="copy" disabled/.test(h) === n < 14); A.U.ins = 'verb'; const v = A.V.over(); kijk(`en de proef bij Verbanden`, /id="prfk"/.test(v) && /id="prfk"[^>]*disabled/.test(v) === n < 7); }
begin({ rust: true }); vul('2026-11-01', 28, i => i % 2 ? {} : loop); kijk('even geen doelen: geen woord over je doel in je maand', !/doel/.test(A.mrep('2026-11').G.join()), A.mrep('2026-11').G);

/* 1 januari 2027, punt 82: slecht met weinig spanning gaf een half blad */
begin(); kijk('stemming slecht is het kleinste blad, hoe rustig je ook was', [1, 2, 3, 4, 5].every(t => A.blad('mood', { mood: 1, tens: t }) === 0)); kijk('veel spanning maakt het kleiner, weinig niet groter', A.blad('mood', { mood: 4, tens: 5 }) < A.blad('mood', { mood: 4, tens: 3 }) && A.blad('mood', { mood: 4, tens: 1 }) === A.blad('mood', { mood: 4, tens: 3 }));

/* in je week is het hart groter: ook het kleinste blad moet erbuiten komen */
begin(); S.days['2026-12-28'] = { d: '2026-12-28', ...dag({ sleep: 1, energy: 1, mood: 1 }) }; vers(); { const h = A.boeket('2026-12-28'), z = +h.match(/scale\(([\d.]+)\)/)[1], r = +h.match(/<circle[^>]* r="(\d+)"/)[1], y = Math.min(...h.match(/<path  d="([^"]+)" fill="var\(--c1\)"/)[1].match(/-?[\d.]+/g).map(Number).filter((_, i) => i % 2)); kijk('een slechte nacht is te zien in je week', (50 - y) * z > r + 3, [y, z, r]); }

/* 1 januari 2027, punt 83: de grote controle */
{ const uits = f => { begin({ trial: { k: 'out', start: '2026-11-30', plan: 'aabb'.repeat(7) } }); vul('2026-11-23', 38, i => f(A.add('2026-11-23', i))); return A.uitsHtml(S.conf.trial); }, hoofd = h => h.match(/class="dark breed" data-a="uitd" data-v="(\w+)"/)[1];
  const nooit = uits(() => ({})), altijd = uits(() => ({ tag: ['Buiten geweest'] })); kijk('lukte het ook zonder proef, dan is iets anders testen de grote knop', hoofd(altijd) === 'ander', hoofd(altijd)); kijk('bleek het moeilijk, dan dezelfde proef opnieuw', hoofd(nooit) === 'weer', hoofd(nooit)); }
begin(); for (let m = 7; m < 13; m++) vul(`2026-${String(m).padStart(2, '0')}-01`, 28, () => ({ mood: 1, energy: 1, tens: 5 })); { const y = [...A.jaarT(A.jaar('')).matchAll(/translate\([-\d.]+ ([-\d.]+)\) scale\(([\d.]+)\)/g)].map(x => +x[1] + 93 * x[2]); kijk('ook je slechtste maand staat boven de heuvel', y.length === 6 && Math.max(...y) < 373, y); }
begin(); vul(A.add(T, -19), 20, () => ({ mood: 1, energy: 1 })); kijk('na 20 dagen is iets hooguit 2 weken laag', A.zwaar().length > 0 && A.zwaar().every(z => !z.w || z.w <= 2), A.zwaar());
begin(); vul(A.add(T, -55), 28, () => ({ work: 3 })); vul(A.add(T, -9), 10, () => ({ work: 3 })); kijk('10 dagen vergelijk je niet met 28', A.freqL().l.every(x => x.b == null), A.freqL().l); vul(A.add(T, -27), 28, () => ({ work: 3 })); kijk('28 met 28 wel', A.freqL().l.some(x => x.b === 28), A.freqL().l);

/* fouten die in een kopie van de app geen enkele test zag */
begin(); vul(A.add(T, -30), 30); S.days[A.add(T, -1)] = { d: A.add(T, -1), sleep: 4 }; A.vers(); kijk('vulde je gisteren al iets in, dan vraagt de app niet of het een gewone dag was', A.gatD() !== A.add(T, -1), A.gatD());
begin(); vul(A.add(T, -30), 26); kijk('na 4 lege dagen is het nog geen welkom terug', !A.wegW()); begin(); vul(A.add(T, -30), 21); kijk('na 9 lege dagen wel', A.wegW());
begin(); S.days[T] = { d: T, mood: 3 }; A.vers(); kijk('stemming zonder spanning is nog niet ingevuld', A.dDone(T) === 0, A.dDone(T));
begin(); vul(A.add(T, -9), 10, i => ({ note: 'woord' + i })); A.U.q = ''; kijk('zoeken begint bij je nieuwste dag', A.zoek().indexOf(`data-v="${T}"`) >= 0);
begin({}); vul('2026-12-14', 7, i => ({ mood: i === 2 ? 1 : 4, tens: 2, energy: 3, sleep: 3 })); S.weeks['2026-12-14'] = { guess: { mood: 3, tens: 2, sleep: 3 } }; Object.assign(A.U, { tab: 'week', w: '2026-12-14' }); { const h = A.V.week().match(/Je moeilijkste dag was [^.<]*/)?.[0]; kijk('je moeilijkste dag is de dag met de laagste stemming', /woensdag/.test(h), h); }
A.opDag(2026, 12, 31, 1); kijk('om 1 uur s nachts is het nog gisteren', A.today() === '2026-12-30', A.today()); A.opDag(2026, 12, 31, 5); kijk('om 5 uur is het een nieuwe dag', A.today() === '2026-12-31', A.today()); A.opDag(2026, 12, 31);

begin(); vul(A.add(T, -4), 5, i => ({ sleep: i + 1, mood: 5 - i, note: 'tekst ' + i })); { const r = A.csv().split('\r\n'), k = r[0].split(';').map(x => x.replace(/["\ufeff]/g, '')), c = (i, n) => r[i]?.split(';')[k.indexOf(n)]?.replace(/"/g, ''); kijk('elke dag staat in de CSV, met je eigen antwoorden', r.length === 6 && [1, 2, 3, 4, 5].every(i => r.slice(1).some((_, j) => c(j + 1, 'slaap') === String(i) && c(j + 1, 'stemming') === String(6 - i) && c(j + 1, 'notitie') === 'tekst ' + (i - 1))), r.slice(0, 3)); }
begin(); vul(A.add(T, -40), 41, () => ({ mood: 1, energy: 1, sleep: 1 })); Object.assign(A.U, { tab: 'over', ins: 'nu' }); { const voor = S.conf.sig !== A.sigK(); try { A.gezien(); } catch (e) { /* de opslag ontbreekt hier */ } kijk('de stip bij Inzicht verdwijnt als je het signaal zag', A.nSig() > 0 && voor && S.conf.sig === A.sigK(), [voor, S.conf.sig]); }

begin(); for (const [tb, tu, kan] of [['08:00', '07:00', 0], ['23:00', '23:00', 0], ['12:00', '11:50', 0], ['23:30', '07:15', 1]]) { const x = { d: T, tb, tu }; kijk(`${tb} tot ${tu}: ${kan ? 'gewoon' : 'de app vraagt of dat klopt, en telt het niet mee'}`, /Klopt dat\?/.test(A.urenH(x, T)) === !kan && (A.inBed(x) != null) === !!kan); }

/* 2 januari 2027, punt 86: gewerkt staat na spanning. mist: een dag waarop enkel gewerkt nog open is */
{ const mist = { mood: 2, sleep: 2, work: undefined }, H = () => A.V.dag();
  begin(); S.days[T] = { d: T, sleep: 3, energy: 3, mood: 3, tens: 3 }; vers(); let h = H(); const p = ['q_tens', 'b_work', 'b_mv', 'b_eat', 'b_tags'].map(k => h.indexOf(`id="${k}"`));
  kijk('gewerkt staat tussen spanning en bewegen', p.every((v, i) => v > 0 && (!i || v > p[i - 1])), p); kijk('na spanning komt de vraag of je werkte', /Heb je vandaag gewerkt/.test(h) && /5 van 9/.test(h));
  A.opDag(2026, 12, 30, 9); vers(); h = H(); kijk("'s ochtends vraagt de app dat niet vanzelf", !/Heb je vandaag gewerkt/.test(h) && /id="vrd"[^>]*data-a="naar" data-v="work"/.test(h));
  begin(); S.days[T] = dag(mist); vers(); kijk('na een zware dag ook niet', A.openV(S.days[T]) === null && !/Heb je vandaag gewerkt/.test(H()));
  begin(); const g = A.add(T, -1); S.days[g] = dag(mist); A.U.d = g; vers(); h = H(); kijk('op een vorige zware dag opent Verder met gewerkt de vraag, geen leeg scherm', /id="vrd"[^>]*data-a="naar" data-v="work"/.test(h), (h.match(/<button id="vrd"[^>]*>/) || [])[0]);
  A.U.d = null; }

/* 2 januari 2027, punt 87: een dag die je aantikt bij je week of maand */
begin(); vul('2026-12-29', 1, () => ({ note: 'Lange wandeling' })); S.days['2026-12-28'] = { d: '2026-12-28', gw: true }; vers();
{ const k = d => A.dagK(A.add(T, d), []); kijk('een ingevulde dag toont wat je invulde', /Lange wandeling/.test(k(-1)) && !/Een gewone dag/.test(k(-1)) && /Pas deze dag aan/.test(k(-1)), k(-1)); kijk('een gewone dag heet een gewone dag', /Een gewone dag/.test(k(-2)), k(-2)); kijk('een lege dag heet leeg', /nog niet ingevuld/.test(k(-3)), k(-3)); }

/* 2 januari 2027, punt 88: 1 kaart tegelijk, 1 knop bij je week schatten, en de extra's */
{ const KA = () => { vers(); const h = A.V.dag(); return ['begin', 'gat', 'prv', 'bkm', 'eerst'].filter(k => h.includes(`id="${k}"`)).join(); }, half = { d: T, sleep: 3, energy: 3, mood: 3, tens: 3, work: 1 };
  begin(); vul(A.add(T, -18), 17); S.days[T] = half; kijk('halverwege geen kaarten', KA() === '', KA()); { const h = A.V.dag(); kijk('wel een rij om gisteren in te vullen', /id="gister"/.test(h)); }
  vul(T, 1, () => ({ work: 1, snack: 1 })); kijk('klaar: eerst alleen de vergeten dag', KA() === 'gat', KA()); S.conf.nietgw = [A.add(T, -1)]; kijk('daarna je backup', KA() === 'bkm', KA()); S.conf.bkl = T; kijk('na Later geen backup meer', !/bkm/.test(KA()), KA());
  S.conf.bkl = null; A.U.qv = 'mood'; kijk('geen kaart onder een vraag die je aanpast', KA() === '', KA()); A.U.qv = null;
  begin(); vul(A.add(T, -30), 30); S.days[T] = half; kijk('na weken zonder backup ook halverwege, onderaan', KA() === 'bkm' && A.V.dag().indexOf('id="bkm"') > A.V.dag().indexOf('id="b_note"'), KA());
  const X = o => { begin(); vul(T, 1, () => o); return A.V.dag().match(/id="b_tags"[^]*?<\/button>/)[0]; }; kijk("extra's bekeken: Geen", /Geen/.test(X({ vk: true })) && /class="los ja"/.test(X({ vk: true })), X({ vk: true })); kijk("niet bekeken: Als je wilt", /Als je wilt/.test(X({ vk: false })), X({ vk: false }));
  begin({}, [2026, 12, 27]); vul('2026-12-21', 7); A.U.blk = 'week'; vers(); { const h = A.V.dag(); kijk('je week schatten heeft 1 knop, en die slaat echt over', /data-a="gskip"/.test(h) && !/id="siz"|id="kl_week"/.test(h), h.slice(-400)); } A.U.blk = null; }

/* 2 januari 2027, punt 89: Android. Chrome laat een backup (json) en een afspraak (ics) niet delen: dan bleef de app vragen om nog een tik, en was er nooit een backup */
const toestel = ua => { const gedaan = []; class Weiger extends Error { get name() { return 'NotAllowedError'; } }
  const B = laad('give,safHtml,UIT,V,S,U,herHtml', { navigator: { userAgent: ua, canShare: () => true, share: async () => { gedaan.push('deel'); if (!/iPhone/.test(ua)) throw new Weiger(); } }, document: { getElementById: () => ({ addEventListener() {}, removeAttribute() {} }), querySelector: () => null, addEventListener() {}, body: { append() {} }, documentElement: { style: {} }, createElement: () => ({ click() {}, remove() {} }) }, File: class {}, URL: { createObjectURL: () => (gedaan.push('download'), 'x'), revokeObjectURL() {} }, innerWidth: 390 }); B.S.days = {}; B.S.weeks = {}; B.S.months = {}; B.S.conf = { seen: true }; B.opDag(2026, 12, 30); return { B, gedaan }; };
const IPH = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1', ANDR = 'Mozilla/5.0 (Linux; Android 15; Pixel 7) AppleWebKit/537.36 Chrome/140.0.0.0 Mobile Safari/537.36';
(async () => {
  for (const [naam, ua, wil] of [['Android', ANDR, 'download'], ['een computer', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0.0.0', 'download'], ['een iPhone', IPH, true]]) { const { B, gedaan } = toestel(ua), g = await B.give('howday backup.json', '{}', 'application/json'); kijk(`een backup lukt op ${naam}`, g === wil, [g, gedaan]); }
  for (const [naam, ua, niet, wel] of [['Android', ANDR, /iPhone|Safari|deelknop|iCloud|Bestanden/, /3 puntjes[^]*App installeren/], ['een iPhone', IPH, /Android|Chrome|Google/, /deelknop[^]*Zet op beginscherm/]]) { const { B } = toestel(ua); B.U.tab = 'opt'; const h = B.safHtml() + B.UIT.map(f => f()).join('') + B.V.opt() + B.herHtml(); kijk(`op ${naam} staat alleen uitleg voor dat toestel`, !niet.test(h), h.match(RegExp('.{60}(' + niet.source + ').{30}'))); kijk(`op ${naam} staat hoe je Howday op je beginscherm zet`, wel.test(B.safHtml()), B.safHtml()); }
  /* punt 91: op Android is er geen haast, dus duwt de kaart over het beginscherm je vragen niet weg */
  { const { B } = toestel(ANDR), T = '2026-12-30', saf = () => /id="saf"/.test(B.safHtml()); B.U.tab = 'dag'; kijk('op Android geen kaart over het beginscherm zolang je dag open is', !saf()); for (const t of ['week', 'maand', 'jaar', 'over']) { B.U.tab = t; kijk(`en niet bij ${t}`, !saf()); } B.U.tab = 'opt'; kijk('wel bij Opties', saf());
    B.S.days[T] = { d: T, ...dag({ work: 1, snack: 1, note: 'x' }) }; B.vers(); B.U.tab = 'dag'; B.V.dag(); kijk('en op Vandaag als je dag klaar is', saf()); const I = toestel(IPH).B; I.U.tab = 'dag'; kijk('op een iPhone staat ze er meteen, want daar kan Safari alles wissen', /id="saf"/.test(I.safHtml())); }
  klaar();
})();

/* punt 91: de testen lezen wat een scherm maakt, maar niet of het ook op het scherm komt. Zo bleef elk scherm waarop je invult leeg, en zag geen enkele test dat */
for (const ua of ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1', 'Mozilla/5.0 (Linux; Android 15; Pixel 7) Chrome/140.0.0.0']) {
  const el = {}, maak = () => new Proxy({ style: { setProperty() {} }, dataset: {}, classList: { toggle() {}, add() {}, remove() {} }, innerHTML: '' }, { get: (o, k) => k in o ? o[k] : k === Symbol.toPrimitive ? () => '' : () => maak(), set: (o, k, v) => (o[k] = v, true) }), pak = i => el[i] ??= maak();
  const B = laad('teken,S,U,V', { navigator: { userAgent: ua }, document: { getElementById: pak, querySelector: pak, querySelectorAll: () => [], addEventListener() {}, body: pak('body'), documentElement: pak('html'), createElement: maak }, history: { pushState() {}, replaceState() {}, back() {} }, getComputedStyle: () => ({ backgroundColor: '' }), scrollTo() {}, scrollY: 0, innerWidth: 390 });
  const op = (naam, conf, u) => { B.S.days = {}; B.S.weeks = {}; B.S.months = {}; B.S.conf = conf; B.opDag(2026, 12, 30); Object.assign(B.U, { tab: 'dag', blk: null, vb: null, start: undefined }, u); el.main = maak(); let e = ''; try { B.teken(1); } catch (x) { e = x.message; } const h = String(el.main.innerHTML); kijk(`${naam} staat echt op het scherm (${/Android/.test(ua) ? 'Android' : 'iPhone'})`, h.replace(/<[^>]*>/g, '').trim().length > 60, [e, h.length]); };
  op('de start', {}, {}); for (const blk of ['mv', 'eat', 'tags', 'note']) op(blk, { seen: true }, { blk }); for (const tab of ['dag', 'week', 'maand', 'jaar', 'opt']) op(tab, { seen: true }, { tab }); for (const ins of ['nu', 'verb', 'versl']) op(ins, { seen: true }, { tab: 'over', ins }); op('de proef', { seen: true }, { tab: 'over', ins: 'verb', vb: 'proef' });
}

/* de versie onderaan Opties moet mee omhoog, anders weet niemand welke app er op een toestel staat */
{ const H = require('fs').readFileSync(process.env.APP || require('path').join(__dirname, '..', 'index.html'), 'utf8'), m = H.match(/ook een antwoord:|ook (?:dat is )?(?:goed|iets) om te weten|niet uit een boek|, niet over jou|niet om perfecte|<li><b>[^<]*\.<\/b>/i); kijk('geen zinnen die als een chatbot klinken (punt 85)', !m, m?.[0]); }
{ const n = +[...require('fs').readFileSync(require('path').join(__dirname, '..', 'CLAUDE.md'), 'utf8').matchAll(/^(\d+)\. /gm)].at(-1)[1]; kijk(`de versie is het laatste punt in CLAUDE.md (${n})`, A.VERSIE[0] === n, A.VERSIE); }

function klaar() { console.log(fout ? fout + ' fouten' : 'Alles klopt'); process.exitCode = fout ? 1 : 0; }
