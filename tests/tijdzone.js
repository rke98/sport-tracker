/* Loopt een vol jaar Vandaag af in een paar tijdzones, met elke dag volledig ingevuld: node tests/tijdzone.js
   Middernacht is hier geen rond getal in UTC. Daardoor bleef het scherm ooit leeg na de laatste vraag. */
const { execFile } = require('child_process'), path = require('path');
if (!process.env.TZT) {
  for (const TZ of ['UTC', 'Europe/Brussels', 'America/New_York', 'Pacific/Auckland']) execFile(process.execPath, [__filename], { env: { ...process.env, TZ, TZT: '1' } }, (e, u) => { console.log(TZ + ': ' + (u || e).toString().trim()); if (e || !u.startsWith('0 ')) process.exitCode = 1; });
  return;
}
const A = require('./app.js')('add,wd,mon,today,eerst'); require('../voorbeeld.js');
let fout = 0, n = 0;
for (let i = 0; i < 20; i++) {
  const d = new Date(2026, 11, 31 - i * 17, 12); A.opDag(d.getFullYear(), d.getMonth() + 1, d.getDate());
  const T = A.today(), V = globalThis.VOORBEELD(T, A, 'nl'), x = V.days[T] ??= { d: T };
  Object.assign(x, { sleep: 4, energy: 4, mood: 4, tens: 2, rest: true, food: { veg: 3 } }); delete x.mv;
  Object.assign(A.S, { days: V.days, weeks: V.weeks, months: V.months, conf: V.conf }); A.vers(); n++;
  try { A.eerst(T); } catch { fout++; }
}
console.log(fout + ' van ' + n + ' dagen fout');
