/* Laadt de echte code uit index.html, zonder scherm en zonder opslag. Zo rekent een test met precies dezelfde functies als de app. */
const fs = require('fs'), vm = require('vm'), path = require('path');
/* op: wat het toestel anders maakt, zoals de naam van de browser. Nodig voor wat op Android anders is dan op een iPhone */
module.exports = function laad(namen, op = {}) {
  let s = fs.readFileSync(process.env.APP || path.join(__dirname, '..', 'index.html'), 'utf8');
  s = s.slice(s.indexOf('<script>\n{') + 10, s.lastIndexOf('}\n</script>'));
  const start = s.indexOf('maat();if(EN)');
  if (start < 0) throw Error('Het einde van de app ziet er anders uit');
  s = s.slice(0, start);
  const niets = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : niets(), apply: () => niets(), set: () => true });
  /* de kop van een scherm wordt bewaard, zodat een test kan lezen wat er staat */
  const kop = { innerHTML: '' }, klok = { nu: +new Date(2026, 11, 31, 20) };
  class Datum extends Date { constructor(...a) { a.length ? super(...a) : super(klok.nu); } static now() { return klok.nu; } }
  const c = { document: { getElementById: i => i === 'hero' ? kop : niets(), querySelector: niets, addEventListener() {}, body: {}, documentElement: niets() }, navigator: op.navigator || {}, addEventListener() {}, location: { hash: '' }, history: {}, matchMedia: () => ({}), setTimeout() {}, setInterval() {}, clearTimeout() {}, queueMicrotask() {}, crypto: {}, console, Date: Datum, ...op };
  vm.createContext(c);
  vm.runInContext(`(()=>{${s}\nglobalThis.App={S,vers(){QC=null},${namen}}})()`, c);
  /* dag: op welke dag (jaar, maand, dag) en op welk uur opent de app? */
  return { ...c.App, kop, opDag(j, m, d, u = 20) { klok.nu = +new Date(j, m - 1, d, u); } };
};
/* toeval dat elke keer hetzelfde is, zodat je een uitslag kan nakijken */
module.exports.toeval = zaad => {
  const R = () => { zaad |= 0; zaad = zaad + 0x6D2B79F5 | 0; let t = Math.imul(zaad ^ zaad >>> 15, 1 | zaad); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { R, G: () => Math.sqrt(-2 * Math.log(R() || 1e-9)) * Math.cos(6.2831853 * R()) };
};
