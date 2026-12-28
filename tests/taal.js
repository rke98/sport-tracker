/* Kijkt na of elke Nederlandse tekst uit index.html een Engelse vertaling heeft in taal-en.js: node tests/taal.js
   Een tekst staat in Ta`...` of in Ta(...). Wat in de opslag blijft staan (zoals 'Alcohol' en 'Wandelen') staat zonder Ta in de code en wordt pas op het scherm vertaald: die namen staan hieronder bij RAUW. */
const fs = require('fs'), path = require('path');
const map = path.join(__dirname, '..'), H = fs.readFileSync(path.join(map, 'index.html'), 'utf8');
const s = H.slice(H.indexOf('<script>\n{') + 9, H.lastIndexOf('</script>'));
const RAUW = ['TAGS', 'CTX', 'SPT', 'SPIER', 'OUD', 'WHY'];
/* de echte kern() en delen() uit de app */
const { kern, delen } = new Function(s.slice(s.indexOf('const kern='), s.indexOf('const plan=')) + ';return{kern,delen}')();

/* deelt de code op in stukjes: tekst, sjabloon, leesteken of naam. Uitleg tussen sterretjes en regex tellen niet mee */
const T = [];
const lees = (i, tot) => {
  let diep = 0;
  while (i < s.length) {
    const c = s[i], vorige = T.at(-1);
    if (/\s/.test(c)) { i++; continue; }
    if (s.startsWith('/*', i)) { i = s.indexOf('*/', i) + 2; continue; }
    if (s.startsWith('//', i)) { i = s.indexOf('\n', i); continue; }
    if (c === "'" || c === '"') { let j = i + 1; while (s[j] !== c) j += s[j] === '\\' ? 2 : 1; T.push({ k: 'tekst', w: new Function('return ' + s.slice(i, j + 1))() }); i = j + 1; continue; }
    if (c === '`') {
      const t = { k: 'sjabloon', w: '' }; T.push(t); let j = i + 1, van = j;
      const stuk = tm => { t.w += new Function('return `' + s.slice(van, tm) + '`')(); };
      while (s[j] !== '`') { if (s[j] === '\\') { j += 2; continue; } if (s.startsWith('${', j)) { stuk(j); t.w += '\uE000'; j = lees(j + 2, '}') + 1; van = j; continue; } j++; }
      stuk(j); T.push({ k: 'einde' }); i = j + 1; continue;
    }
    if (c === '/' && (!vorige || vorige.k === 'teken' && !')]}'.includes(vorige.w) || vorige.w === 'return')) { let j = i + 1, blok = false; while (s[j] !== '/' || blok) { if (s[j] === '\\') j++; else if (s[j] === '[') blok = true; else if (s[j] === ']') blok = false; j++; } j++; while (/[a-z]/.test(s[j])) j++; T.push({ k: 'regex' }); i = j; continue; }
    if (/[\w$]/.test(c)) { let j = i; while (/[\w$]/.test(s[j])) j++; T.push({ k: 'naam', w: s.slice(i, j) }); i = j; continue; }
    if (tot && c === tot && !diep) return i;
    if ('{[('.includes(c)) diep++; if ('}])'.includes(c)) diep--;
    T.push({ k: 'teken', w: c }); i++;
  }
  return i;
};
lees(0);

const nodig = new Set();
const neem = t => { for (const [tekst, stuk] of delen(t)) { if (!tekst) continue; const k = kern(stuk)[1]; if (/[a-zA-Zéë]{2}/.test(k.replace(/\{\d\}/g, '')) && !/^https?:/.test(k)) nodig.add(k); } };
/* vanaf een open haakje: alle tekst tot het bijbehorende haakje dicht */
const binnen = (i, doe, stop) => { let d = 0; for (; i < T.length; i++) { const t = T[i]; if (t.k === 'teken') { if ('([{'.includes(t.w)) d++; else if (')]}'.includes(t.w)) { d--; if (d <= 0 && !stop) return; } else if (stop && !d && ',;'.includes(t.w)) return; } doe(t, i); } };
const vergelijkt = i => T[i - 1]?.w === '=' && '=!'.includes(T[i - 2]?.w) || T[i + 1]?.w === '=' && T[i + 2]?.w === '=';
T.forEach((t, i) => {
  if (t.k !== 'naam') return;
  if (t.w === 'Ta' && T[i + 1]?.k === 'sjabloon') neem(T[i + 1].w);
  if (t.w === 'Ta' && T[i + 1]?.w === '(' && T[i - 1]?.w !== 'function') binnen(i + 1, (x, j) => { if (x.k === 'tekst' && !vergelijkt(j) && !(T[j + 1]?.w === ':' && '{,'.includes(T[j - 1]?.w))) neem(x.w); });
  if (t.w === 'sleu' && T[i + 1]?.w === '(') { let d = 0; binnen(i + 1, (x, j) => { if (x.k === 'teken') d += '([{'.includes(x.w) ? 1 : ')]}'.includes(x.w) ? -1 : 0; else if (d === 2 && T[j + 1]?.w === ':' && '{,'.includes(T[j - 1]?.w)) neem(x.w); }); }
  if (RAUW.includes(t.w) && T[i + 1]?.w === '=' && T[i + 2]?.w !== '=') binnen(i + 2, (x, j) => { if ((x.k === 'tekst' || x.k === 'naam' && T[j + 1]?.w === ':') && /^[A-ZÉ][a-zé]/.test(x.w)) neem(x.w); }, true);
});
module.exports = nodig;

if (require.main === module) {
  new Function('globalThis', fs.readFileSync(path.join(map, 'taal-en.js'), 'utf8'))(globalThis);
  const W = globalThis.WOORDEN, gaten = t => [...new Set(t.match(/\{\d\}/g) || [])].sort().join();
  /* ids en woorden die in beide talen gelijk zijn */
  const gelijk = new Set(fs.readFileSync(path.join(__dirname, 'taal-gelijk.txt'), 'utf8').split('\n').filter(Boolean));
  const keer = {}; for (const m of fs.readFileSync(path.join(map, 'taal-en.js'), 'utf8').matchAll(/^("(?:[^"\\]|\\.)*"): /gm)) keer[m[1]] = (keer[m[1]] || 0) + 1;
  const dubbel = Object.keys(keer).filter(k => keer[k] > 1), mist = [...nodig].filter(k => !(k in W) && !gelijk.has(k)), over = Object.keys(W).filter(k => !nodig.has(k)), fout = Object.keys(W).filter(k => gaten(k) !== gaten(W[k])), streep = Object.keys(W).filter(k => /[-–—]/.test(W[k]));
  for (const [naam, l] of [['Nog niet vertaald', mist], ['Niet meer gebruikt', over], ['Een gat ontbreekt', fout], ['Staat er dubbel', dubbel], ['Met een streepje', streep]]) { console.log(naam + ': ' + l.length); l.forEach(k => console.log('  ' + k)); }
  console.log(nodig.size + ' teksten nagekeken');
  process.exit(mist.length || fout.length || dubbel.length ? 1 : 0);
}
