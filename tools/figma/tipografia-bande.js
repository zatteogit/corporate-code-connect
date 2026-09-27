// Tipografia per breakpoint accanto al componente (CODA 4.403, 27/09). Da incollare in use_figma cambiando solo CASO.
// Nel kit le sole dimensioni di testo che cambiano col breakpoint sono il titolo dell'intro e le voci della barra a tab
// (ogni `font-size` dentro un `@media` di core.css): lì, e solo lì, il confronto per banda ha senso, e sta vicino al
// componente invece che nella 02 (che mostra la scala pubblica, fissa a ogni banda).
//
// Una `.doc/example-plate` nella section del componente: etichetta, didascalia con la regola del kit, e nello slot una
// tabella con le sei bande (tela di ognuna) e una riga per elemento. Per ogni banda si sceglie lo stile (un solo stile
// responsive, oppure due stili che il componente alterna per variante) e si risolve la dimensione; bande consecutive
// uguali fanno una cella sola, e ogni cella appunta il modo `Responsive` della sua prima banda. Ripetibile: la piastra
// si riconosce dal nome e si rifà.
const CASI = {
  intro: {
    page: '4292:29517', section: '4347:180709', at: { x: 1344, y: 790 },
    label: 'Tipografia per breakpoint',
    caption: 'Titolo dell’intro: 28 fino a sm, 32 da md',
    rule: 'Nel kit è un h1.heading.h2, e da md vale @media (min-width: 768px) .module-intro .module-heading .h2 { font-size: 2rem }. Lo porta lo stile .component/intro/heading-2-intro, con la dimensione su mod-intro/heading-2/font-size; le altre h2 restano 28 a ogni banda.',
    rows: [{ name: 'titolo', text: 'Titulus paginae', style: () => '.component/intro/heading-2-intro' }],
  },
  tabs: {
    page: '13194:219962', section: '17941:48348', at: { x: 160, y: 648 },
    label: 'Tipografia per breakpoint',
    caption: 'Voci della barra a tab: 24 fino a sm, 28 da md',
    rule: 'Nel kit da md vale @media (min-width: 768px) .nav-tabs { font-size: 1.75rem }. Due stili, .component/tabs/label-xs e .component/tabs/label-md, che il componente alterna per banda.',
    rows: [{ name: 'voce', text: 'Comunicati', style: m => (m === 'xs' || m === 'sm') ? '.component/tabs/label-xs' : '.component/tabs/label-md' }],
  },
};
const CASO = 'intro'; // oppure 'tabs'
const C = CASI[CASO];
const LABEL_W = 220;

const page = await figma.getNodeByIdAsync(C.page);
await figma.setCurrentPageAsync(page);
const section = await figma.getNodeByIdAsync(C.section);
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
const allVars = await figma.variables.getLocalVariablesAsync();
const vw = allVars.find(v => v.name === 'BS/viewport/default-width');
const styles = await figma.getLocalTextStylesAsync();
const byName = n => styles.find(s => s.name === n);
const docA = byName('.documentation/.spec-name'), docB = byName('.documentation/.spec-detail'); // come le righe della 02
for (const s of [docA, docB, ...styles.filter(s => s.name.startsWith('.component/intro') || s.name.startsWith('.component/tabs'))]) await figma.loadFontAsync(s.fontName);

// vecchia piastra
for (const c of section.children.filter(c => c.name === 'tipografia per breakpoint')) c.remove();

const plateMain = await figma.getNodeByIdAsync('18611:1377');
const plate = plateMain.createInstance();
section.appendChild(plate);
plate.name = 'tipografia per breakpoint';
plate.x = C.at.x; plate.y = C.at.y;
const defs = plateMain.componentPropertyDefinitions;
const key = p => Object.keys(defs).find(k => k.startsWith(p + '#'));
for (const f of plate.findAll(n => n.type === 'TEXT')) for (const fn of f.getRangeAllFontNames(0, f.characters.length)) await figma.loadFontAsync(fn);
plate.setProperties({ [key('label')]: C.label, [key('caption')]: C.caption, [key('has-caption')]: true });
const slot = plate.findOne(n => n.type === 'SLOT' || (n.componentPropertyReferences && n.componentPropertyReferences.slotContentId));
for (const c of [...slot.children]) c.remove();

const table = figma.createAutoLayout('VERTICAL', { name: 'bande', itemSpacing: 0, fills: [] });
slot.appendChild(table); table.layoutSizingHorizontal = 'FILL';
const W = slot.width - (slot.paddingLeft || 0) - (slot.paddingRight || 0);
const colW = (W - LABEL_W) / MODES.length;
const txt = async (parent, style, chars) => { const t = figma.createText(); parent.appendChild(t); await t.setTextStyleIdAsync(style.id); t.characters = chars; return t; };
// intestazione
// la regola del kit sta nello slot, dove il testo va a capo (la didascalia della piastra no: è un figlio d'istanza)
const rule = await txt(table, docB, C.rule);
rule.name = 'regola'; rule.layoutSizingHorizontal = 'FILL'; rule.textAutoResize = 'HEIGHT';
table.itemSpacing = 16;
const head = figma.createAutoLayout('HORIZONTAL', { name: 'bands-header', itemSpacing: 0, fills: [], paddingBottom: 8 });
table.appendChild(head); head.layoutSizingHorizontal = 'FILL';
const sp = figma.createAutoLayout('VERTICAL', { name: 'spacer', fills: [] }); head.appendChild(sp); sp.resize(LABEL_W, 14); sp.layoutSizingHorizontal = 'FIXED';
for (const m of MODES) {
  const c = figma.createAutoLayout('VERTICAL', { name: m.name, itemSpacing: 2, fills: [] }); head.appendChild(c);
  c.resize(colW, c.height); c.layoutSizingHorizontal = 'FIXED';
  await txt(c, docA, m.name.toUpperCase());
  await txt(c, docB, String(vw ? await resolve(vw.id, m.name) : ''));
}
const out = { rows: [] };
for (const r of C.rows) {
  const per = [];
  for (const m of MODES) {
    const st = byName(r.style(m.name));
    const fsVar = st.boundVariables && st.boundVariables.fontSize;
    per.push({ st, v: fsVar ? await resolve(fsVar.id, m.name) : st.fontSize });
  }
  const runs = [];
  per.forEach((p, i) => { const last = runs[runs.length - 1]; if (last && last.st.id === p.st.id && last.v === p.v) last.n++; else runs.push({ ...p, i, n: 1 }); });
  const row = figma.createAutoLayout('HORIZONTAL', { name: 'row-' + r.name, itemSpacing: 0, fills: [], paddingTop: 16, paddingBottom: 16 });
  table.appendChild(row); row.layoutSizingHorizontal = 'FILL';
  const spec = figma.createAutoLayout('VERTICAL', { name: 'spec', itemSpacing: 4, fills: [] }); row.appendChild(spec);
  spec.resize(LABEL_W, spec.height); spec.layoutSizingHorizontal = 'FIXED';
  await txt(spec, docA, r.name);
  await txt(spec, docB, [...new Set(runs.map(x => x.st.name))].join('\n'));
  for (const [k, x] of runs.entries()) {
    const cell = figma.createAutoLayout('VERTICAL', { name: 'cell ' + MODES[x.i].name + (x.n > 1 ? '–' + MODES[x.i + x.n - 1].name : ''), itemSpacing: 6, fills: [] });
    row.appendChild(cell); cell.resize(colW * x.n, cell.height); cell.layoutSizingHorizontal = 'FIXED';
    cell.setExplicitVariableModeForCollection(RESP, MODES[x.i].modeId);
    await txt(cell, docB, (k === 0 ? '' : 'da ' + MODES[x.i].name.toUpperCase() + ' · ') + x.v + ' px · ' + x.st.fontName.style);
    const t = await txt(cell, x.st, r.text);
    t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT';
  }
  out.rows.push(r.name + ': ' + runs.map(x => MODES[x.i].name + '×' + x.n + '=' + x.v + ' ' + x.st.name).join(' | '));
}
// la section cresce se la piastra esce
const bottom = plate.y + plate.height + 160, right = plate.x + plate.width + 160;
if (bottom > section.height || right > section.width) section.resizeWithoutConstraints(Math.max(section.width, right), Math.max(section.height, bottom));
out.plate = plate.id; out.size = [Math.round(plate.width), Math.round(plate.height)]; out.section = [Math.round(section.width), Math.round(section.height)];
return out;
