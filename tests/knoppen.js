/* Kijkt of elke knop iets doet en of elke kleur bestaat. Zo valt het op als er bij het opruimen te veel weg ging.
   Gebruik: node tests/knoppen.js */
const fs = require('fs'), path = require('path');
const s = fs.readFileSync(process.env.APP || path.join(__dirname, '..', 'index.html'), 'utf8');
const van = s.indexOf('const A={'), tot = s.indexOf('\n};', van);
if (van < 0 || tot < 0) throw Error('De lijst met acties (A) ziet er anders uit');
const acties = s.slice(van, tot), uniek = r => [...new Set([...s.matchAll(r)].map(m => m[1]))];
/* een actie staat in A als naam(...){ */
const doet = k => RegExp('(^|[\\s,{/])(async )?' + k + '\\([^()]*\\)\\{').test(acties);
const knoppen = uniek(/data-a="([a-z0-9]+)"/gi).filter(k => !doet(k));
/* namen die met ${...} gemaakt worden, staan hier voluit */
const gemaakt = ['sleep', 'energy', 'mood', 'tens'].map(k => '--k_' + k);
const kleuren = [...uniek(/var\((--[a-z0-9_]+)[),]/gi), ...gemaakt].filter(k => !RegExp(k + '\\s*[:"\',]').test(s.replace(/var\(--[a-z0-9_]+/gi, '')));
console.log('Knoppen die niets doen: ' + knoppen.length, knoppen.join(' '));
console.log('Kleuren en maten die niet bestaan: ' + kleuren.length, kleuren.join(' '));
process.exitCode = knoppen.length + kleuren.length ? 1 : 0;
