// Migrazione delle board alle tele del 26/09 (in use_figma): 375 → 414, 1280 → 1368, 1920 → 1512; 744, 834 e 1024 restano.
// Decisione dell'utente del 26/09 (dati StatCounter Italia agosto 2026 + preset Figma, v. HANDOFF).
//
// Per ogni board (frame di primo livello di una section) di SEZIONI:
//   1. larghezza: se è una tela vecchia, `resize(nuova, altezza)` e poi `layoutSizingVertical = 'HUG'` se era HUG;
//      una board legata a `BS/viewport/default-width` segue da sé la variabile e non si tocca;
//   2. nome: `@375` → `@414`, `@1280` → `@1368`, `@1920` → `@1512`;
//   3. limiti di banda: `minWidth` e `maxWidth` legati a `BS/viewport/min-width` e `max-width`, e modo di Responsive
//      appuntato sulla banda della propria larghezza (così i limiti e ogni token si risolvono su quella banda);
//   4. tavola: nella section le colonne (board con la stessa x di partenza) si rispaziano tenendo gli stacchi di prima,
//      e la section si rifila tenendo il margine destro e quello sotto.
// Ripetibile: una board già migrata non cambia; i legami si riscrivono uguali. Si ferma a 40 s e dice cosa resta.
const SEZIONI = __SEZIONI__;
const NUOVA = { 375: 414, 1280: 1368, 1920: 1512 };
const MODO = { 414: '2018:0', 744: '2018:1', 834: '2018:2', 1024: '2018:3', 1368: '2018:4', 1512: '2018:5' };
const resp = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:2018:2');
const vMin = await figma.variables.getVariableByIdAsync('VariableID:2018:13');
const vMax = await figma.variables.getVariableByIdAsync('VariableID:2019:14');
const t0 = Date.now(), log = [];
let finito = true;
for (const sid of SEZIONI) {
  if (Date.now() - t0 > 40000) { finito = false; break; }
  const s = await figma.getNodeByIdAsync(sid); if (!s) { log.push(sid + ': non trovata'); continue; }
  const board = s.children.filter(n => (n.type === 'FRAME' || n.type === 'COMPONENT') && [375, 414, 744, 834, 1024, 1280, 1368, 1920, 1512].includes(Math.round(n.width)));
  // colonne per x di partenza, con il bordo destro di prima
  const col = new Map();
  for (const f of s.children) { const k = Math.round(f.x); const c = col.get(k) || { x: k, destra0: 0, nodi: [] }; c.destra0 = Math.max(c.destra0, f.x + f.width); c.nodi.push(f); col.set(k, c); }
  const colonne = [...col.values()].sort((a, b) => a.x - b.x);
  const margineDx = s.width - Math.max(...s.children.map(n => n.x + n.width)), margineGiu = s.height - Math.max(...s.children.map(n => n.y + n.height));
  let fatte = 0;
  for (const f of board) {
    const w = Math.round(f.width), nw = NUOVA[w] || w;
    const legata = f.boundVariables && f.boundVariables.width;
    if (nw !== w && !legata) { const hug = f.layoutSizingVertical === 'HUG'; f.resize(nw, f.height); if (hug) f.layoutSizingVertical = 'HUG'; fatte++; }
    f.name = f.name.replace(/@375\b/, '@414').replace(/@1280\b/, '@1368').replace(/@1920\b/, '@1512');
    if (f.layoutMode && f.layoutMode !== 'NONE' && f.type === 'FRAME') { f.setBoundVariable('minWidth', vMin); f.setBoundVariable('maxWidth', vMax); }
    const m = MODO[Math.round(f.width)];
    if (m && f.type === 'FRAME' && (f.explicitVariableModes || {})[resp.id] !== m) f.setExplicitVariableModeForCollection(resp, m);
  }
  // rispaziatura delle colonne: stesso stacco fra il bordo destro della colonna prima e la x della successiva
  for (let i = 1; i < colonne.length; i++) {
    const prima = colonne[i - 1], qui = colonne[i];
    const stacco = qui.x - prima.destra0;   // lo stacco di prima, fra i bordi originali
    const nx = Math.max(...prima.nodi.map(n => n.x + n.width)) + stacco, dx = nx - Math.min(...qui.nodi.map(n => n.x));
    for (const n of qui.nodi) n.x += dx;
  }
  s.resizeWithoutConstraints(Math.max(...s.children.map(n => n.x + n.width)) + margineDx, Math.max(...s.children.map(n => n.y + n.height)) + margineGiu);
  log.push(s.name + ': ' + board.length + ' board, ' + fatte + ' ridimensionate');
}
return { log, finito, s: Math.round((Date.now() - t0) / 1000) };
