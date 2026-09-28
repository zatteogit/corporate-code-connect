// Foundations 01 · Colori: rigenera le pillole dei consumatori di ogni riga dal file (use_figma).
// Una riga (`row`) ha il semantico scritto nel primo TEXT di `si`; i consumatori sono le variabili COLOR di
// Theme, Component e Semantic che lo citano come alias diretto in almeno un modo (anche dentro un valore
// composto colore + opacità), contate UNICHE. Le pillole si clonano da un campione per collection, così
// colori e stile restano quelli della scheda. Ripetibile: ricostruisce da zero il contenuto di ogni `th`.
// Nato il 26/09 dopo la riduzione di Theme (le pillole elencavano variabili cancellate).
const CHAIN = '16285:151';
const page = await figma.getNodeByIdAsync('16272:4213'); await figma.setCurrentPageAsync(page);
const chain = await figma.getNodeByIdAsync(CHAIN);
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colName = id => cols.find(c => c.id === id).name;
const vars = await figma.variables.getLocalVariablesAsync('COLOR');
const byName = new Map(vars.filter(v => colName(v.variableCollectionId) === 'Semantic').map(v => [v.name, v]));
const consumers = new Map();
const aliasIds = val => {
  if (!val || typeof val !== 'object') return [];
  if (val.type === 'VARIABLE_ALIAS') return [val.id];
  return Object.values(val).flatMap(aliasIds);
};
for (const v of vars) {
  const cn = colName(v.variableCollectionId);
  if (!['Theme', 'Component', 'Semantic'].includes(cn)) continue;
  const ids = new Set(Object.values(v.valuesByMode).flatMap(aliasIds));
  for (const id of ids) { if (!consumers.has(id)) consumers.set(id, new Map()); consumers.get(id).set(v.id, [v.name, cn]); }
}
// campioni di pillola per collection
const templ = {};
const colorOf = p => p.fills.length ? Object.values(p.fills[0].color).map(x => x.toFixed(2)).join(',') : '';
const KNOWN = { '0.94,0.94,0.96': 'Theme', '1.00,0.96,0.84': 'Component', '0.90,0.92,1.00': 'Semantic' };
for (const p of chain.findAll(n => n.name === 'ch' && n.type === 'FRAME' && n.parent.name === 'th')) {
  const k = KNOWN[colorOf(p)]; if (k && !templ[k]) templ[k] = p;
}
if (Object.keys(templ).length < 3) return 'campioni mancanti: ' + Object.keys(templ).join(',');
const t0 = templ.Theme.children.find(c => c.type === 'TEXT'); await figma.loadFontAsync(t0.fontName);
const out = [];
for (const row of chain.children.filter(r => r.name === 'row')) {
  const si = row.findOne(n => n.name === 'si'); const semName = si.findAll(n => n.type === 'TEXT')[0].characters;
  const sem = byName.get(semName); if (!sem) { out.push('?? ' + semName); continue; }
  const th = row.findOne(n => n.name === 'th');
  const before = th.children.length;
  // i campioni possono stare in questa riga: si clonano prima di svuotarla
  const list = [...(consumers.get(sem.id) || new Map()).values()].sort((a, b) => a[0].localeCompare(b[0]));
  const nuovi = list.map(([nm, cn]) => { const c = templ[cn].clone(); c.visible = true; c.children.find(k => k.type === 'TEXT').characters = nm; c.children.find(k => k.type === 'TEXT').name = nm; return c; });
  for (const c of [...th.children]) if (!Object.values(templ).some(t => t.id === c.id)) c.remove();
  for (const c of nuovi) th.appendChild(c);
  for (const c of [...th.children]) if (Object.values(templ).some(t => t.id === c.id) && !nuovi.includes(c)) { c.visible = false; }
  out.push(semName + ': ' + before + ' → ' + nuovi.length);
}
// i campioni rimasti nascosti in una riga si tolgono alla fine
for (const t of Object.values(templ)) if (!t.visible) t.remove();
return out.join('\n');
