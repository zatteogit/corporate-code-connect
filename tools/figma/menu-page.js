// Page «Menu»: i sei telai del menu del kit (da Pages) e i due prototipi (da Navigation) insieme (in use_figma).
// Decisione dell'utente del 26/09: una page apposita, i telai a sei tele restano accanto al prototipo.
//
// Sezioni in fila a y=0 con gutter 400, margine interno 200 su tutti i lati, page da (0,0). I punti di partenza del
// prototipo (le due Home) passano da Navigation alla page nuova. La sezione di Pages da cui escono i telai
// («Liste e strutturali - Esempi») si rifila su quello che resta. Ripetibile: se la page c'è, la riusa.
const GUTTER = 400, M = 200;
const PAGES = '17348:2023', NAV = '13194:219962', LISTE = '17627:23988';
const TELAI = ['17499:6091', '17499:6208', '17499:6349', '17499:6488', '17499:6626', '17499:6776'];
const PROTO = ['16251:122262', '16251:122263'];
const HOME = { '13194:224146': 'Menu desktop (1280)', '15214:80143': 'Menu mobile (375)' };

let page = figma.root.children.find(p => p.name === 'Menu');
if (!page) {
  page = figma.createPage(); page.name = 'Menu';
  const i = figma.root.children.findIndex(p => p.id === PAGES);
  figma.root.insertChild(i + 1, page);
}
// rifila una section sui figli: margine M su tutti i lati
function rifila(s) {
  const k = s.children; if (!k.length) return;
  const x0 = Math.min(...k.map(n => n.x)), y0 = Math.min(...k.map(n => n.y));
  for (const n of k) { n.x += M - x0; n.y += M - y0; }
  s.resizeWithoutConstraints(Math.max(...k.map(n => n.x + n.width)) + M, Math.max(...k.map(n => n.y + n.height)) + M);
}
// 1. telai del kit
let kit = page.children.find(n => n.name === 'Menu - Esempi');
if (!kit) { kit = figma.createSection(); kit.name = 'Menu - Esempi'; page.appendChild(kit); }
for (const id of TELAI) { const f = await figma.getNodeByIdAsync(id); if (f && f.parent.id !== kit.id) { const x = f.x; kit.appendChild(f); f.x = x; f.y = M; } }
rifila(kit);
// 2. prototipi
const nav = await figma.getNodeByIdAsync(NAV); await nav.loadAsync();
const flussi = (nav.flowStartingPoints || []).filter(fl => !Object.keys(HOME).includes(fl.nodeId));
for (const id of PROTO) { const s = await figma.getNodeByIdAsync(id); if (s.parent.id !== page.id) page.appendChild(s); rifila(s); }
nav.flowStartingPoints = flussi;
// 3. fila
let x = 0;
for (const s of [kit, ...PROTO.map(id => page.children.find(n => n.id === id))]) { s.x = x; s.y = 0; x += s.width + GUTTER; }
page.flowStartingPoints = Object.entries(HOME).map(([nodeId, name]) => ({ nodeId, name }));
// 4. la sezione di Pages rimasta
const liste = await figma.getNodeByIdAsync(LISTE); rifila(liste);
return { page: page.id, sezioni: page.children.map(s => s.name + ' ' + Math.round(s.x) + ',' + Math.round(s.y) + ' ' + Math.round(s.width) + '×' + Math.round(s.height)), liste: Math.round(liste.width) + '×' + Math.round(liste.height), flussiNav: flussi.length };
