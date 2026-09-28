// Stampa lo script use_figma delle anatomie: `node tools/figma/anatomie/componi.mjs <section>[,<section>…] [nome1,nome2]`.
// Con `--misure` (ovunque fra gli argomenti) stampa invece il secondo passaggio (misure.js), da lanciare in una chiamata
// separata dopo la costruzione: ridisegna misure e richiami sulla geometria assestata.
// Le section (id e testi) stanno in contenuti.mjs; il motore è costruisci.js. Più section in una chiamata sola, finché
// lo script resta sotto i 50 kB e la chiamata sotto i 60 s; il secondo argomento rifà solo quei componenti.
import { readFileSync } from 'node:fs';
import { SEZIONI } from './contenuti.mjs';
const argv = process.argv.slice(2).filter(a => a !== '--misure');
const MISURE = process.argv.includes('--misure');
const keys = (argv[0] || '').split(',').filter(Boolean);
for (const k of keys) if (!SEZIONI[k]) { console.error('section sconosciuta: ' + k + ' — note: ' + Object.keys(SEZIONI).join(', ')); process.exit(1); }
const motore = readFileSync(new URL('./costruisci.js', import.meta.url), 'utf8')
  .split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n'); // senza commenti: lo script deve stare nei 50 kB
const lista = keys.map(k => {
  const c = { ...SEZIONI[k] };
  if (!c.ordine) c.ordine = Object.keys(c.componenti || {}); // l'ordine della colonna è quello di contenuti.mjs
  if (argv[1]) c.solo = argv[1].split(',');
  if (MISURE) { // al secondo passaggio servono solo le parti (dove stanno), non i testi
    c.componenti = Object.fromEntries(Object.entries(c.componenti || {}).map(([n, v]) =>
      [n, v.parts ? { parts: v.parts.map(({ text, ...q }) => q) } : {}]));
    delete c.ordine;
  }
  return c;
});
let corpo = motore;
if (MISURE) {
  // dal motore servono solo le costanti in testa (fino alle funzioni di testo) e le funzioni di geometria
  const L = motore.split('\n'), at = re => L.findIndex(l => re.test(l));
  const testa = L.slice(0, at(/^function text\(/)).join('\n');
  const geo1 = L.slice(at(/^function byPath\(/), at(/^const variantProps/)).join('\n');
  const geo2 = L.slice(at(/^let SCALE/), at(/^async function anatomy\(/)).join('\n');
  const passo = readFileSync(new URL('./misure.js', import.meta.url), 'utf8').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
  corpo = [testa, geo1, geo2, passo].join('\n');
}
const out = 'const LISTA = ' + JSON.stringify(lista) + ';\n' + corpo;
if (out.length > 49000) { console.error('script troppo lungo: ' + out.length); process.exit(1); }
process.stdout.write(out);
