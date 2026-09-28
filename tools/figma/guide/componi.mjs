// Stampa lo script use_figma per le guide scelte: node tools/figma/guide/componi.mjs <chiave> [<chiave>…]
// Le guide di una chiamata devono stare sulla stessa page (lo script cambia page una volta sola).
import { readFileSync } from 'node:fs';
import { GUIDE } from './contenuti.mjs';
const keys = process.argv.slice(2);
const sel = GUIDE.filter(g => keys.includes(g.key));
if (sel.length !== keys.length) throw new Error('chiavi sconosciute: ' + keys.filter(k => !GUIDE.some(g => g.key === k)));
const pages = [...new Set(sel.map(g => g.page))];
if (pages.length > 1) throw new Error('guide su page diverse: ' + pages);
const tpl = readFileSync(new URL('./costruisci.js', import.meta.url), 'utf8');
process.stdout.write(tpl.replace('/*GUIDE*/[]', JSON.stringify(sel)).replace('/*PAGE*/null', JSON.stringify(pages[0])));
