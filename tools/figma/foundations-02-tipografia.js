// Scheda 02 · Tipografia (CODA 4.401-4.403). Da incollare in use_figma così com'è; ripetibile: rigenera le righe dagli
// stili e dalle variabili, non da numeri scritti.
//
// Ogni riga `row-<stile>`: specifica a sinistra (larga LABEL_W), campione a destra. Il `fontSize` dello stile si risolve
// sulle sei bande di `Responsive` seguendo gli alias: se è lo stesso a ogni banda (oggi è così per tutta la scala pubblica
// del kit) il campione è uno solo, a tutta larghezza; se cambia, la riga si apre in colonne per banda come la Typography
// di Poste.it — bande consecutive uguali fanno una cella sola, ogni cella appunta il modo `Responsive` della sua prima
// banda, e dalla seconda porta l'etichetta «da MD · 32 px». L'intestazione con le bande (`bands-header`) compare solo
// nelle sezioni che hanno almeno una riga a colonne. Le colonne sulla scala fissa erano rumore (rilievo dell'utente, 27/09).
//
// Le righe il cui campione porta uno stile privato (nome col punto davanti) si tolgono: nella 02 sta solo la scala
// pubblica (decisione dell'utente, 27/09). I separatori `sep` si rimettono fra le righe.
const FOUNDATIONS = '16272:4213';
const LISTS = ['16278:16', '16278:79', '16278:177', '18358:1222']; // Heading & Display · Body · Label · Utility
const LABEL_W = 200, GAP = 20;

const page = await figma.getNodeByIdAsync(FOUNDATIONS);
await figma.setCurrentPageAsync(page);
const sheet = await figma.getNodeByIdAsync('16278:2');
const fonts = new Map();
for (const t of sheet.findAllWithCriteria({ types: ['TEXT'] })) for (const f of t.getRangeAllFontNames(0, t.characters.length)) fonts.set(f.family + '|' + f.style, f);
for (const f of fonts.values()) await figma.loadFontAsync(f);

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const RESP = cols.find(c => c.name === 'Responsive');
const MODES = RESP.modes;
async function resolve(varId, modeName) {
  const v = await figma.variables.getVariableByIdAsync(varId);
  const col = cols.find(c => c.id === v.variableCollectionId) || await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
  const m = col.modes.find(x => x.name === modeName) || col.modes.find(x => x.modeId === col.defaultModeId);
  const val = v.valuesByMode[m.modeId];
  if (val && typeof val === 'object' && val.type === 'VARIABLE_ALIAS') return resolve(val.id, modeName);
  return val;
}
const vw = (await figma.variables.getLocalVariablesAsync()).find(v => v.name === 'BS/viewport/default-width');
const canvas = {};
for (const m of MODES) canvas[m.name] = vw ? await resolve(vw.id, m.name) : '';

const out = { removedRows: [], rebuilt: 0, runs: {} };
let specA = null, specB = null, sepProto = null;
const cache = {};
const getStyle = async id => cache[id] || (cache[id] = await figma.getStyleByIdAsync(id));

for (const lid of LISTS) {
  const list = await figma.getNodeByIdAsync(lid);
  if (!list) continue;
  const W = list.width - list.paddingLeft - list.paddingRight;
  const colW = (W - LABEL_W - GAP) / MODES.length;
  for (const c of [...list.children]) {
    if (c.type === 'RECTANGLE' && c.name === 'sep') { if (!sepProto) { sepProto = c.clone(); page.appendChild(sepProto); sepProto.visible = false; } c.remove(); }
    else if (c.name === 'bands-header') c.remove();
  }
  let banded = false;
  for (const row of list.children.filter(c => c.type === 'FRAME' && c.name.startsWith('row-'))) {
    const spec = row.children.find(c => c.name === 'spec');
    // al secondo giro il campione sta nella prima cella: lo si riporta nella riga prima di togliere le celle
    const oldBands = row.children.find(c => c.name === 'bands');
    let sample = oldBands ? oldBands.children[0].findOne(n => n.type === 'TEXT' && typeof n.textStyleId === 'string' && n.textStyleId && !n.characters.startsWith('da ')) : row.findOne(n => n.type === 'TEXT' && n.parent.name !== 'spec');
    if (oldBands && sample) { row.appendChild(sample); oldBands.remove(); }
    const st = sample && typeof sample.textStyleId === 'string' ? await getStyle(sample.textStyleId) : null;
    if (!st || st.name.startsWith('.')) { out.removedRows.push(row.name); row.remove(); continue; }
    if (!specA) { specA = spec.children[0].textStyleId; specB = spec.children[1].textStyleId; }
    const fsVar = st.boundVariables && st.boundVariables.fontSize;
    const vals = [];
    for (const m of MODES) vals.push(fsVar ? await resolve(fsVar.id, m.name) : st.fontSize);
    const runs = [];
    vals.forEach((v, i) => { if (runs.length && runs[runs.length - 1].v === v) runs[runs.length - 1].n++; else runs.push({ v, i, n: 1 }); });
    out.runs[st.name] = runs.map(r => MODES[r.i].name + '×' + r.n + '=' + r.v).join(' ');
    row.itemSpacing = GAP; row.counterAxisAlignItems = 'MIN';
    row.insertChild(0, spec);
    spec.resize(LABEL_W, spec.height); spec.layoutSizingHorizontal = 'FIXED';
    if (runs.length === 1) {
      // scala fissa: un campione solo, a tutta larghezza, senza modo appuntato
      row.appendChild(sample);
      sample.layoutSizingHorizontal = 'FILL'; sample.textAutoResize = 'HEIGHT';
    } else {
      banded = true;
      const b = figma.createAutoLayout('HORIZONTAL', { name: 'bands', itemSpacing: 0, fills: [] });
      row.appendChild(b); b.layoutSizingHorizontal = 'FILL';
      runs.forEach((r, k) => {
        const cell = figma.createAutoLayout('VERTICAL', { name: 'cell ' + MODES[r.i].name + (r.n > 1 ? '–' + MODES[r.i + r.n - 1].name : ''), itemSpacing: 6, fills: [], clipsContent: false });
        b.appendChild(cell);
        cell.resize(colW * r.n, cell.height); cell.layoutSizingHorizontal = 'FIXED'; cell.layoutSizingVertical = 'HUG';
        cell.setExplicitVariableModeForCollection(RESP, MODES[r.i].modeId);
        if (k > 0) {
          const lab = figma.createText(); cell.appendChild(lab);
          lab.textStyleId = specB; lab.characters = 'da ' + MODES[r.i].name.toUpperCase() + ' · ' + r.v + ' px';
        }
        const t = k === 0 ? sample : sample.clone();
        cell.appendChild(t);
        t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT';
      });
    }
    out.rebuilt++;
  }
  const kept = list.children.filter(c => c.name.startsWith('row-'));
  kept.forEach((row, i) => { if (i > 0 && sepProto) { const s = sepProto.clone(); s.visible = true; list.insertChild(list.children.findIndex(c => c.id === row.id), s); s.layoutSizingHorizontal = 'FILL'; } });
  if (kept.length && banded) {
    const h = figma.createAutoLayout('HORIZONTAL', { name: 'bands-header', itemSpacing: GAP, fills: [], paddingBottom: 8 });
    list.insertChild(0, h); h.layoutSizingHorizontal = 'FILL';
    const sp = figma.createAutoLayout('VERTICAL', { name: 'spacer', fills: [] }); h.appendChild(sp); sp.resize(LABEL_W, 14); sp.layoutSizingHorizontal = 'FIXED';
    const hb = figma.createAutoLayout('HORIZONTAL', { name: 'bands', itemSpacing: 0, fills: [] }); h.appendChild(hb); hb.layoutSizingHorizontal = 'FILL';
    for (const m of MODES) {
      const c = figma.createAutoLayout('VERTICAL', { name: m.name, itemSpacing: 2, fills: [] }); hb.appendChild(c);
      c.resize(colW, c.height); c.layoutSizingHorizontal = 'FIXED';
      const a = figma.createText(); c.appendChild(a); a.textStyleId = specA; a.characters = m.name.toUpperCase();
      const z = figma.createText(); c.appendChild(z); z.textStyleId = specB; z.characters = String(canvas[m.name]);
    }
  }
}
if (sepProto) sepProto.remove();
return out;
