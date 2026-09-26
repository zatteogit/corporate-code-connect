// Aggiorna le voci del prototipo del menu a quelle di produzione (in use_figma). Nato il 26/09.
//
// DATI: l'albero del menu di posteitaliane.it estratto da `tools/gate/menu-prod.mjs` (L1, tree) più la mappa
// schermata → percorso (`scr`: nome del frame → [voce di I livello, voce di II livello]). Si incollano al posto del
// segnaposto DATI. MODO: 'desktop' (mod-drilldown-menu columns, un livello per colonna) o 'mobile' (single, un livello solo).
//
// Per ogni schermata: titoli dei livelli, numero di voci (clona o toglie `.atom-nav-v-li` negli slot), etichetta,
// livello, figli, voce aperta (`state=open` sul percorso). Poi ricabla ogni voce:
//   - hover: CHANGE_TO la variante hover della stessa voce, SENZA transizione: nel kit e in produzione le voci e i
//     titoli del drilldown hanno `transition: 0s` (misurato il 26/09);
//   - clic: NAVIGATE alla schermata del pannello della voce, se esiste, senza transizione (i livelli del drilldown non
//     ne hanno).
// Le transizioni di apertura e chiusura del menu le sistema `menu-transizioni.js`.
// Ripetibile: riscrive tutto da capo, e si ferma a 40 s (si rilancia per finire).
const DATI = __DATI__;
const MODO = __MODO__;
const SEZIONE = MODO === 'desktop' ? '16251:122262' : '16251:122263';
const HOVER = { 'I:1': '7267:36884', 'I:0': '8565:6774', 'II:1': '7272:133498', 'II:0': '8653:3741', 'III:0': '7267:38843' };
const HEAD_HOVER = '7263:139814';

const sez = await figma.getNodeByIdAsync(SEZIONE);
let p = sez; while (p.type !== 'PAGE') p = p.parent; await figma.setCurrentPageAsync(p);
figma.skipInvisibleInstanceChildren = false;
const frames = sez.children.filter(c => c.type === 'FRAME');
const byName = Object.fromEntries(frames.map(f => [f.name, f]));
const schermata = (a, b) => { const n = Object.keys(DATI.scr).find(k => DATI.scr[k][0] === a && DATI.scr[k][1] === b); return n && byName[n] ? byName[n].id : null; };

// livelli da mostrare: [{h, items:[{t, lv, son, st, go}]}]
function livelli(a, b) {
  const L1 = { h: 'Poste Italiane', items: DATI.L1.map(([t, son]) => ({ t, lv: 'I', son: !!son, st: t === a ? 'open' : 'default', go: son ? schermata(t, null) : null })) };
  if (!a) return [L1];
  const L2 = { h: a, items: DATI.tree[a].map(([t, son]) => ({ t, lv: 'II', son: !!son, st: t === b ? 'open' : 'default', go: son ? schermata(a, t) : null })) };
  if (!b) return [L1, L2];
  const L3 = { h: b, items: DATI.tree[a].find(x => x[0] === b)[2].map(t => ({ t, lv: 'III', son: false, st: 'default', go: null })) };
  return [L1, L2, L3];
}
const reazione = (trigger, dest, nav) => ({ trigger: { type: trigger }, actions: [{ type: 'NODE', destinationId: dest, navigation: nav, transition: null, resetVideoPosition: false }] });

async function riempi(sec0, spec, qui) {
  const head = sec0.findOne(n => n.name === '.atom-nav-menu-heading');
  if (head) {
    const t = head.findOne(n => n.type === 'TEXT'); await figma.loadFontAsync(t.fontName);
    t.characters = spec.h;
    const linked = head.mainComponent && /linked/.test(head.mainComponent.name);
    await head.setReactionsAsync(linked ? [reazione('ON_HOVER', HEAD_HOVER, 'CHANGE_TO')] : []);
  }
  const ul = sec0.findOne(n => n.name === 'ul');
  let lis = ul.children.filter(n => n.name === '.atom-nav-v-li');
  while (lis.length < spec.items.length) { const c = lis[lis.length - 1].clone(); ul.appendChild(c); c.layoutSizingHorizontal = 'FILL'; lis = ul.children.filter(n => n.name === '.atom-nav-v-li'); }
  while (lis.length > spec.items.length) { lis.pop().remove(); }
  for (let i = 0; i < spec.items.length; i++) {
    // prima la variante, poi il font del testo che ne esce, poi l'etichetta: una voce aperta può avere un altro peso
    const it = spec.items[i], li = lis[i];
    li.setProperties({ state: it.st, level: it.lv, 'has-son': it.son ? 'true' : 'false' });
    const tx = li.findOne(n => n.type === 'TEXT' && n.visible); if (tx) await figma.loadFontAsync(tx.fontName);
    const lk = Object.keys(li.componentProperties).find(k => k.startsWith('label'));
    li.setProperties({ [lk]: it.t });
    const r = [];
    if (it.st === 'default') r.push(reazione('ON_HOVER', HOVER[it.lv + ':' + (it.son ? 1 : 0)], 'CHANGE_TO'));
    if (it.go && it.go !== qui) r.push(reazione('ON_CLICK', it.go, 'NAVIGATE')); // Figma rifiuta il clic verso la schermata stessa
    await li.setReactionsAsync(r);
  }
}

const t0 = Date.now(), log = [];
for (const f of frames) {
  const path = DATI.scr[f.name]; if (!path) continue;
  if (f.getSharedPluginData('corporate.sync', 'menu-prod') === DATI.versione) continue;
  if (Date.now() - t0 > 40000) { log.push('…tempo, rilanciare'); break; }
  const inst = f.children.find(c => c.name === 'section-drilldown-menu'); if (!inst) { log.push(f.name + ': senza drilldown'); continue; }
  const L = livelli(path[0], path[1]);
  if (MODO === 'desktop') {
    for (let i = 0; i < L.length; i++) {
      const slot = inst.findOne(n => n.type === 'SLOT' && n.name === 'layer-' + (i + 1));
      await riempi(slot.findOne(n => n.name === '.drilldown-section-obj'), L[i], f.id);
    }
  } else {
    const slot = inst.findOne(n => n.type === 'SLOT' && n.name === 'panel');
    await riempi(slot.findOne(n => n.name === '.drilldown-section-obj'), L[L.length - 1], f.id);
  }
  f.setSharedPluginData('corporate.sync', 'menu-prod', DATI.versione);
  log.push(f.name + ': ' + L.map(l => l.items.length).join('/'));
}
return log;
