// Stampa lo script use_figma che crea (o rifà) i tre componenti di documentazione delle anatomie, sul modello di
// Poste.it (.doc-callout, .doc-measure, .doc-prop; 28/09): `node tools/figma/anatomie/doc-componenti.mjs > /tmp/x.js`.
// Stanno in Extra › documentation, col punto davanti al nome (non si pubblicano). Ripetibile: un set che esiste già
// viene tolto e rifatto solo se non ha istanze; se ne ha, lo script si ferma e lo dice.
import { readFileSync } from 'node:fs';
const G = JSON.parse(readFileSync(new URL('./glifi.json', import.meta.url)));

const script = `
const GLYPHS = ${JSON.stringify(G.glyphs)};
const HATCH = ${JSON.stringify(G.hatch)};
const HATCH_GAP = ${JSON.stringify(G.hatchGap)}; // verso opposto: padding «/», gap «\\» (richiesta dell'utente, 28/09)
const SECTION = '17922:95120'; // Extra › documentation
const sec = await figma.getNodeByIdAsync(SECTION);
let page = sec; while (page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const solid = (h, o = 1) => [{ type: 'SOLID', color: hex(h), opacity: o }];
const PURPLE = '#8638E5', PINK = '#A83060', BLUE = '#1A5FA8', CHIP = '#F1EAFF', GLYPH = '#9747FF';
const log = [];

for (const name of ['.doc/anatomy-callout', '.doc/anatomy-measure', '.doc/anatomy-value', '.doc/anatomy-prop']) {
  const old = sec.children.find(c => c.name === name);
  if (!old) continue;
  let n = 0; for (const v of old.children) n += (await v.getInstancesAsync()).length;
  if (n) throw new Error(name + ' ha ' + n + ' istanze: non lo rifaccio');
  old.remove(); log.push('tolto ' + name);
}

function text(chars, style, size, color) {
  const t = figma.createText(); t.fontName = { family: 'Inter', style }; t.fontSize = size;
  t.characters = chars; t.fills = solid(color); t.lineHeight = { unit: 'PIXELS', value: size + 2 };
  return t;
}
function comp(name) { const c = figma.createComponent(); c.name = name; c.fills = []; return c; }
function place(set, x, y) { sec.appendChild(set); set.x = x; set.y = y; }

// ── richiamo: pallino numerato + tratteggio che si allunga (FILL sul verso del richiamo) ──
const dirs = [];
for (const d of ['down', 'up', 'right', 'left']) {
  const c = comp('direction=' + d);
  const vert = d === 'down' || d === 'up';
  c.layoutMode = vert ? 'VERTICAL' : 'HORIZONTAL';
  c.counterAxisAlignItems = 'CENTER'; c.itemSpacing = 0;
  c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO';
  const m = figma.createFrame(); m.name = 'marker'; m.resize(20, 20); m.cornerRadius = 10; m.fills = solid(PURPLE);
  m.layoutMode = 'HORIZONTAL'; m.primaryAxisAlignItems = 'CENTER'; m.counterAxisAlignItems = 'CENTER';
  m.primaryAxisSizingMode = 'FIXED'; m.counterAxisSizingMode = 'FIXED';
  const t = text('1', 'Semi Bold', 11, '#FFFFFF'); t.name = 'number'; t.textAlignHorizontal = 'CENTER'; m.appendChild(t);
  const l = figma.createFrame(); l.name = 'leader'; l.fills = [];
  l.strokes = solid(PURPLE); l.dashPattern = [3, 3]; l.strokeAlign = 'INSIDE';
  if (vert) { l.resize(1, 20); l.strokeTopWeight = 0; l.strokeBottomWeight = 0; l.strokeRightWeight = 0; l.strokeLeftWeight = 1; }
  else { l.resize(20, 1); l.strokeLeftWeight = 0; l.strokeRightWeight = 0; l.strokeBottomWeight = 0; l.strokeTopWeight = 1; }
  const first = d === 'down' || d === 'right';
  if (first) { c.appendChild(m); c.appendChild(l); } else { c.appendChild(l); c.appendChild(m); }
  l.layoutGrow = 1;
  if (vert) c.resize(20, 40); else c.resize(40, 20);
  dirs.push(c);
}
const callout = figma.combineAsVariants(dirs, page);
callout.name = '.doc/anatomy-callout';
const pNum = callout.addComponentProperty('number', 'TEXT', '1');
for (const v of callout.children) v.findOne(n => n.name === 'number').componentPropertyReferences = { characters: pNum };
callout.layoutMode = 'HORIZONTAL'; callout.itemSpacing = 40; callout.counterAxisAlignItems = 'CENTER';
callout.paddingLeft = callout.paddingRight = callout.paddingTop = callout.paddingBottom = 40;
callout.primaryAxisSizingMode = 'AUTO'; callout.counterAxisSizingMode = 'AUTO';
callout.strokes = solid(PURPLE); callout.dashPattern = [10, 5]; callout.cornerRadius = 5;
callout.description = 'Richiamo numerato delle anatomie: il pallino sta fuori dal componente, il tratteggio arriva alla parte. Si allunga ridimensionando l’istanza.';

// ── misura: banda tratteggiata (padding rosa, gap blu) con il valore al centro ──
const kinds = [];
for (const [k, col] of [['band', PINK], ['gap', BLUE]]) {
  const c = comp('kind=' + k); c.resize(40, 16); c.clipsContent = false;
  const f = figma.createFrame(); f.name = 'fondo'; f.resize(40, 16); f.fills = solid(col, 0.16); f.clipsContent = true;
  c.appendChild(f); f.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
  const h = figma.createVector(); h.name = 'hatch';
  h.vectorPaths = [{ windingRule: 'NONZERO', data: k === 'gap' ? HATCH_GAP : HATCH }];
  h.strokes = solid(col, 0.55); h.strokeWeight = 1; h.fills = [];
  f.appendChild(h); h.x = 0; h.y = 0; h.constraints = { horizontal: 'MIN', vertical: 'MIN' };
  const b = figma.createFrame(); b.name = 'badge'; b.fills = solid(col); b.cornerRadius = 3;
  b.layoutMode = 'HORIZONTAL'; b.paddingLeft = b.paddingRight = 4; b.paddingTop = b.paddingBottom = 1;
  b.primaryAxisSizingMode = 'AUTO'; b.counterAxisSizingMode = 'AUTO';
  const t = text('16', 'Bold', 11, '#FFFFFF'); t.name = 'value'; b.appendChild(t);
  c.appendChild(b); b.x = (40 - b.width) / 2; b.y = (16 - b.height) / 2;
  b.constraints = { horizontal: 'CENTER', vertical: 'CENTER' };
  kinds.push(c);
}
const measure = figma.combineAsVariants(kinds, page);
measure.name = '.doc/anatomy-measure';
const pVal = measure.addComponentProperty('value', 'TEXT', '16');
const pBadge = measure.addComponentProperty('has-badge', 'BOOLEAN', true); // spento quando il numero esce dalla banda
for (const v of measure.children) {
  v.findOne(n => n.name === 'value').componentPropertyReferences = { characters: pVal };
  v.findOne(n => n.name === 'badge').componentPropertyReferences = { visible: pBadge };
}
measure.layoutMode = 'HORIZONTAL'; measure.itemSpacing = 40; measure.counterAxisAlignItems = 'CENTER';
measure.paddingLeft = measure.paddingRight = measure.paddingTop = measure.paddingBottom = 40;
measure.primaryAxisSizingMode = 'AUTO'; measure.counterAxisSizingMode = 'AUTO';
measure.strokes = solid(PURPLE); measure.dashPattern = [10, 5]; measure.cornerRadius = 5;
measure.description = 'Misura a vista delle anatomie: band = padding, gap = spazio fra i figli. Il valore è quello del componente, letto dal generatore.';

// ── valore: il solo numero, messo fuori dalla banda quando la banda è più sottile (rilievo dell'utente, 28/09) ──
const vals = [];
for (const v of measure.children) {
  const c = comp(v.name); c.layoutMode = 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
  const b = v.findOne(n => n.name === 'badge').clone(); c.appendChild(b); vals.push(c);
}
const value = figma.combineAsVariants(vals, page);
value.name = '.doc/anatomy-value';
const pV2 = value.addComponentProperty('value', 'TEXT', '16');
for (const v of value.children) v.findOne(n => n.name === 'value').componentPropertyReferences = { characters: pV2 };
value.layoutMode = 'HORIZONTAL'; value.itemSpacing = 40; value.counterAxisAlignItems = 'CENTER';
value.paddingLeft = value.paddingRight = value.paddingTop = value.paddingBottom = 40;
value.primaryAxisSizingMode = 'AUTO'; value.counterAxisSizingMode = 'AUTO';
value.strokes = solid(PURPLE); value.dashPattern = [10, 5]; value.cornerRadius = 5;
value.description = 'Il numero di una misura messo fuori dalla banda, quando la banda è più sottile del numero.';

// ── proprietà: chip col glifo del tipo di proprietà, il nome e (facoltativo) il valore ──
const types = [];
for (const [k, svg] of Object.entries(GLYPHS)) {
  const c = comp('type=' + k);
  c.layoutMode = 'HORIZONTAL'; c.itemSpacing = 5; c.counterAxisAlignItems = 'CENTER';
  c.paddingLeft = c.paddingRight = 6; c.paddingTop = c.paddingBottom = 3;
  c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO';
  c.cornerRadius = 6; c.fills = solid(CHIP);
  const g = figma.createNodeFromSvg(svg); g.name = 'glyph'; g.resize(14, 14); c.appendChild(g);
  const n = text('property', 'Semi Bold', 10, '#1A1C1E'); n.name = 'name'; c.appendChild(n);
  const v = text('value', 'Semi Bold', 10, '#595959'); v.name = 'value'; c.appendChild(v);
  types.push(c);
}
const prop = figma.combineAsVariants(types, page);
prop.name = '.doc/anatomy-prop';
const pName = prop.addComponentProperty('name', 'TEXT', 'property');
const pValue = prop.addComponentProperty('value', 'TEXT', 'value');
const pHas = prop.addComponentProperty('has-value', 'BOOLEAN', false);
for (const v of prop.children) {
  v.findOne(n => n.name === 'name').componentPropertyReferences = { characters: pName };
  v.findOne(n => n.name === 'value').componentPropertyReferences = { characters: pValue, visible: pHas };
}
prop.layoutMode = 'HORIZONTAL'; prop.itemSpacing = 12; prop.counterAxisAlignItems = 'CENTER';
prop.paddingLeft = prop.paddingRight = prop.paddingTop = prop.paddingBottom = 16;
prop.primaryAxisSizingMode = 'AUTO'; prop.counterAxisSizingMode = 'AUTO';
prop.strokes = solid(PURPLE); prop.dashPattern = [10, 5]; prop.cornerRadius = 5;
prop.description = 'Chip di proprietà delle anatomie: variant, boolean, text, slot, swap, mode (collection di variabili e bande in cui la parte cambia).';

// in fila dopo gli altri componenti della section
let x = Math.max(...sec.children.filter(c => !['.doc/anatomy-callout', '.doc/anatomy-measure', '.doc/anatomy-value', '.doc/anatomy-prop'].includes(c.name)).map(c => c.x + c.width)) + 80;
const y0 = 160;
for (const s of [callout, measure, value, prop]) { place(s, x, y0); x += s.width + 80; }
sec.resizeWithoutConstraints(Math.max(sec.width, x + 80), sec.height);
return JSON.stringify({ log, callout: callout.id, measure: measure.id, value: value.id, prop: prop.id, sec: [sec.width, sec.height] });
`;
process.stdout.write(script);
