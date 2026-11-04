// Stampa lo script use_figma che porta le guide di famiglia nelle Spec native di Figma.
//   node tools/figma/spec/componi.mjs anteprima <chiave>[,<chiave>…]   → solo lettura, restituisce il Markdown
//   node tools/figma/spec/componi.mjs scrivi <chiave>[,<chiave>…]      → crea le Spec accanto alle section
//   node tools/figma/spec/componi.mjs elenco                           → chiavi e section
// Le chiavi sono quelle di tools/figma/guide/contenuti.mjs; per le schede esistenti (button, cards, …) la section si
// ricava in Figma dal genitore della scheda, quindi si passa l'id della scheda come «section» e lo script risale.
import { readFileSync } from 'node:fs';
import { GUIDE } from '../guide/contenuti.mjs';
const [modo, lista = ''] = process.argv.slice(2);
if (modo === 'elenco') { for (const g of GUIDE) console.log(g.key.padEnd(16), g.section || ('scheda ' + g.sheet), g.title || g.name); process.exit(0); }
if (!['anteprima', 'scrivi'].includes(modo)) throw new Error('modo: anteprima | scrivi | elenco');
const keys = lista.split(',').filter(Boolean);
const sel = GUIDE.filter(g => keys.includes(g.key));
if (!keys.length || sel.length !== keys.length) throw new Error('chiavi sconosciute: ' + keys.filter(k => !GUIDE.some(g => g.key === k)));
const ids = [...new Set(sel.map(g => g.section || g.sheet))];
const tpl = readFileSync(new URL('./guide-in-spec.js', import.meta.url), 'utf8');
process.stdout.write(tpl.replace("/*MODO*/'anteprima'", JSON.stringify(modo)).replace('/*SECTIONS*/[]', JSON.stringify(ids)));
