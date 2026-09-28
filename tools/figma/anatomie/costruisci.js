// Anatomie per componente, sul modello di Poste.it (28/09). Non si incolla a mano: lo stampa
// `node tools/figma/anatomie/componi.mjs <section>[,<section>…] [solo]` con LISTA riempita da contenuti.mjs.
//
// Per ogni componente della section fa una coppia «pair · <nome>»:
//   a sinistra «block — DOCUMENTATION · <nome> anatomy»: descrizione, piastra con un'istanza vera (appuntata al modo
//     Responsive della sua variante di breakpoint), richiami numerati, misure a vista (padding rosa, gap blu, valori
//     letti dal componente), legenda, e le parti con i chip delle proprietà che le governano;
//   a destra «block — <TIER> · <nome>» col set spostato dentro (spostarlo non tocca istanze né Code Connect).
// I chip si ricavano dal componente, non si scrivono: boolean/text/swap/slot dai componentPropertyReferences della
// parte, variant dagli assi che cambiano la parte (firma della parte fra la variante di default e le sorelle che
// differiscono su un asse solo), mode dalle variabili legate nella parte che cambiano valore fra i modi (Responsive:
// quali campi; Theme: light · dark). I testi (descrizione, parti) vengono da contenuti.mjs.
// Ripetibile: una coppia che c'è già si smonta (il set torna nella section) e si rifà.
//
// ⚠ Scrive solo dentro la section indicata; non tocca le guide («guide · …»), che restano a sinistra.

// const LISTA = [{ section: '…', ordine, solo, componenti: { '<nome>': { desc, variant, props, width, scale, parts: [{ title, path|find|child, text }] } } }];
const PURPLE = '#8638E5', PINK = '#A83060', BLUE = '#1A5FA8', ORANGE = '#E8730C';
const TIER_COL = { ATOM: '#0B7A75', COMPONENT: '#7B61FF', MODULE: '#B5157D', UTILITY: '#5D5E61' };
const DOC = { callout: '18767:185', measure: '18767:196', prop: '18767:227', value: '18819:251' };
const W_MIN = 760;

figma.skipInvisibleInstanceChildren = false;
for (const s of ['Regular', 'Semi Bold', 'Bold', 'Italic']) await figma.loadFontAsync({ family: 'Inter', style: s });
const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const solid = (h, o = 1) => [{ type: 'SOLID', color: hex(h), opacity: o }];
const toHex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const docSet = {}; for (const [k, id] of Object.entries(DOC)) docSet[k] = await figma.getNodeByIdAsync(id);
const docVar = (k, name) => docSet[k].children.find(v => v.name === name);
const colls = {}; for (const c of await figma.variables.getLocalVariableCollectionsAsync()) colls[c.id] = c;
const RESP = Object.values(colls).find(c => c.name === 'Responsive');
let log = [];

function text(chars, style, size, color, lh) {
  const t = figma.createText(); t.fontName = { family: 'Inter', style }; t.fontSize = size;
  t.characters = chars; t.fills = solid(color); if (lh) t.lineHeight = { unit: 'PIXELS', value: lh };
  return t;
}
function frame(name, dir, o = {}) {
  const f = figma.createFrame(); f.name = name; f.fills = o.fill ? solid(o.fill) : [];
  if (dir) { f.layoutMode = dir; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; }
  f.itemSpacing = o.gap || 0; const p = o.pad || [0, 0, 0, 0];
  [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = p;
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) { f.strokes = solid(o.stroke); f.strokeWeight = 1; if (o.dash) f.dashPattern = o.dash; }
  f.clipsContent = false;
  return f;
}
// testo a capo in una colonna: si scrive, poi FILL (v. CLAUDE.md: FILL prima del contenuto resta a 0)
// i `…` dei testi diventano tratti in semibold viola (classi del kit, proprietà), senza backtick
function para(parent, chars, style, size, color, lh) {
  const spans = []; let plain = '', i = 0;
  for (const part of chars.split('`')) { if (i++ % 2) { spans.push([plain.length, plain.length + part.length]); } plain += part; }
  const t = text(plain, style, size, color, lh); parent.appendChild(t);
  for (const [a, b] of spans) if (b > a) { t.setRangeFontName(a, b, { family: 'Inter', style: 'Semi Bold' }); t.setRangeFills(a, b, solid('#5B2BB5')); }
  t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; return t;
}
function pill(label, col) {
  const p = frame('pill', 'HORIZONTAL', { fill: col, pad: [4, 10, 4, 10], radius: 999 });
  p.appendChild(text(label, 'Bold', 10, '#FFFFFF', 13)); return p;
}
function header(parent, label, col, title) {
  const h = frame('header', 'HORIZONTAL', { gap: 12, pad: [0, 0, 12, 0] }); h.counterAxisAlignItems = 'CENTER';
  h.appendChild(pill(label, col)); h.appendChild(text(title, 'Semi Bold', 14, '#1A1C1E', 18));
  parent.appendChild(h);
  const filo = frame('filo', null); filo.resize(10, 1); filo.fills = solid('#E2E2E6'); parent.appendChild(filo);
  filo.layoutSizingHorizontal = 'FILL';
}
const tierOf = n => n.startsWith('.atom-') ? 'ATOM' : n.startsWith('comp-') ? 'COMPONENT' : n.startsWith('mod-') ? 'MODULE' : 'UTILITY';
const cleanKey = k => k.split('#')[0];

// ── variabili: una variabile «cambia» se il valore risolto non è uguale in tutti i modi della sua collection ──
const vcache = {};
async function vget(id) { if (!(id in vcache)) vcache[id] = await figma.variables.getVariableByIdAsync(id); return vcache[id]; }
async function resolve(v, modeId, depth = 0) {
  // una variabile di una library esterna (collection non locale) si conta come costante
  if (!colls[v.variableCollectionId]) return 'ext:' + v.id;
  let val = v.valuesByMode[modeId];
  if (val === undefined) val = v.valuesByMode[colls[v.variableCollectionId].defaultModeId];
  if (val && val.type === 'VARIABLE_ALIAS' && depth < 8) {
    const t = await vget(val.id); if (!t) return null;
    if (!colls[t.variableCollectionId]) return 'ext:' + t.id;
    const tm = t.variableCollectionId === v.variableCollectionId ? modeId : colls[t.variableCollectionId].defaultModeId;
    return resolve(t, tm, depth + 1);
  }
  return JSON.stringify(val);
}
const changes = {};
async function varChanges(id) {
  if (id in changes) return changes[id];
  const v = await vget(id); if (!v || !colls[v.variableCollectionId]) return (changes[id] = null);
  const c = colls[v.variableCollectionId]; const vals = new Set();
  for (const m of c.modes) vals.add(await resolve(v, m.modeId));
  return (changes[id] = vals.size > 1 ? c.name : null);
}
const FIELD = f => /idth|eight/.test(f) ? 'misure' : /padding/.test(f) ? 'padding' : /Spacing/.test(f) ? 'gap' :
  /fill|stroke|color/i.test(f) ? 'colore' : /font|letter|line/i.test(f) ? 'testo' : /visible/.test(f) ? 'visibilità' :
  /radius/i.test(f) ? 'raggio' : f;

// ── la firma di una parte, per capire quali assi la cambiano ──
function sig(n, d = 0) {
  if (!n) return 'x';
  let s = [n.type, n.name, n.visible ? 1 : 0, Math.round(n.width), Math.round(n.height), n.layoutMode || '',
    n.paddingTop, n.paddingLeft, n.itemSpacing].join(',');
  try { const f = (n.fills || []).filter(p => p.visible !== false && p.type === 'SOLID').map(p => toHex(p.color) + (p.opacity ?? 1)); s += '|f' + f; } catch (e) {}
  try { const k = (n.strokes || []).filter(p => p.visible !== false && p.type === 'SOLID').map(p => toHex(p.color)); s += '|s' + k + n.strokeWeight; } catch (e) {}
  if (n.type === 'INSTANCE') { try { s += '|m' + n.mainComponent?.id; } catch (e) {} return s; }
  if (n.type === 'TEXT') { try { s += '|t' + String(n.fontSize) + String(n.fontName?.style); } catch (e) {} return s; }
  if ('children' in n && d < 6) s += '[' + n.children.map(c => sig(c, d + 1)).join(';') + ']';
  return s;
}
function byPath(root, path) {
  let n = root;
  for (const name of path) { if (!n || !('children' in n)) return null; n = n.children.find(c => c.name === name) || null; }
  return n;
}
function pathOf(node, root) {
  const p = []; let n = node;
  while (n && n.id !== root.id) { p.unshift(n.name); n = n.parent; }
  return n ? p : null;
}
const variantProps = v => Object.fromEntries(v.name.split(', ').map(s => s.split('=').map(x => x.trim())));

async function chipsFor(set, defV, partPath, isRoot) {
  const defs = set.type === 'COMPONENT_SET' ? set.componentPropertyDefinitions : (set.componentPropertyDefinitions || {});
  const out = []; const seen = new Set();
  const add = (type, name, value) => { const k = type + name; if (seen.has(k)) return; seen.add(k); out.push({ type, name, value }); };
  const M = byPath(defV, partPath); if (!M) return out;
  // assi di variante
  if (set.type === 'COMPONENT_SET') {
    const dp = variantProps(defV);
    for (const [axis, d] of Object.entries(defs)) {
      if (d.type !== 'VARIANT') continue;
      const a = cleanKey(axis); let changed = false;
      for (const v of set.children) {
        const vp = variantProps(v);
        if (vp[a] === dp[a]) continue;
        if (!Object.keys(dp).every(k => k === a || vp[k] === dp[k])) continue;
        const other = byPath(v, partPath);
        if (isRoot) { const r1 = sig(M, 99), r2 = other ? sig(other, 99) : 'x'; if (r1 !== r2) changed = true; }
        else if (sig(M) !== sig(other)) changed = true;
        if (changed) break;
      }
      if (changed) add('variant', a, a === 'breakpoint' ? 'Responsive' : '');
    }
  }
  // riferimenti a proprietà nella parte (senza entrare nelle istanze annidate)
  const walk = n => {
    const r = n.componentPropertyReferences || {};
    if (r.visible && !isRoot) add('boolean', cleanKey(r.visible), '');
    if (r.characters) add('text', cleanKey(r.characters), '');
    if (r.mainComponent) add('swap', cleanKey(r.mainComponent), '');
    if (n.type === 'SLOT') add('slot', n.name, '');
    if (n.type === 'INSTANCE' || !('children' in n)) return;
    for (const c of n.children) walk(c);
  };
  if (isRoot) { const r = M.componentPropertyReferences || {}; } else walk(M);
  // modi: variabili legate che cambiano fra i modi
  const modes = {};
  const scan = async (n, d) => {
    for (const [f, b] of Object.entries(n.boundVariables || {})) {
      const list = Array.isArray(b) ? b : [b];
      for (const x of list) { if (!x || !x.id) continue; const c = await varChanges(x.id); if (c) (modes[c] = modes[c] || new Set()).add(FIELD(f)); }
    }
    if (isRoot && d > 0) return;
    if (n.type === 'INSTANCE' || !('children' in n) || d > 5) return;
    for (const c of n.children) await scan(c, d + 1);
  };
  await scan(M, 0);
  for (const [c, fields] of Object.entries(modes)) add('mode', c, c === 'Theme' ? 'light · dark' : [...fields].join(', '));
  return out;
}

function chip(c) {
  const i = docVar('prop', 'type=' + c.type).createInstance();
  const props = {}; for (const k of Object.keys(i.componentProperties)) {
    if (k.startsWith('name')) props[k] = c.name; else if (k.startsWith('value')) props[k] = c.value || ' '; else if (k.startsWith('has-value')) props[k] = !!c.value;
  }
  i.setProperties(props); i.name = 'prop · ' + c.name; return i;
}

// ── la piastra: istanza, richiami, misure ──
let SCALE = 1;
function box(n, ref) { const a = n.absoluteBoundingBox, b = ref.absoluteBoundingBox; return { x: a.x - b.x, y: a.y - b.y, w: a.width, h: a.height }; }
// side: da che parte sta la banda (top, bottom, left, right) o il verso del gap (gap-h: fra figli affiancati, gap-v: fra
// figli impilati). Se la banda è più sottile del numero, il numero esce dalla banda (.doc/anatomy-value) e non copre il
// contenuto (rilievo dell'utente del 28/09): sopra, sotto o di lato alla banda; i gap in una fila sotto o a destra
// dell'istanza, allineati al loro gap. I numeri messi fuori non si sovrappongono fra loro.
const PLACED = {};
function measure(parent, kind, value, x, y, w, h, side) {
  if (w < 0.5 || h < 0.5) return;
  const label = String(Math.round(value / SCALE * 100) / 100);
  const m = docVar('measure', 'kind=' + kind).createInstance();
  const pr = {}; for (const k of Object.keys(m.componentProperties)) { if (k.startsWith('value')) pr[k] = label; }
  m.setProperties(pr);
  parent.appendChild(m); m.layoutPositioning = 'ABSOLUTE'; m.resize(w, h); m.x = x; m.y = y;
  m.name = 'misura · ' + kind + ' ' + value;
  const v = docVar('value', 'kind=' + kind).createInstance();
  const kv = Object.keys(v.componentProperties).find(k => k.startsWith('value')); v.setProperties({ [kv]: label });
  const bw = v.width, bh = v.height;
  const fits = side === 'left' || side === 'right' || side === 'gap-h' ? w >= bw + 2 : h >= bh + 2;
  if (fits) { v.remove(); return; }
  const kh = Object.keys(m.componentProperties).find(k => k.startsWith('has-badge')); m.setProperties({ [kh]: false });
  parent.appendChild(v); v.layoutPositioning = 'ABSOLUTE'; v.name = 'valore · ' + kind + ' ' + value;
  const inst = parent.children.find(c => c.type === 'INSTANCE' && !c.name.startsWith('misura') && !c.name.startsWith('richiamo') && !c.name.startsWith('valore'));
  const I = box(inst, parent);
  let vx, vy, dx = 0, dy = 0;
  if (side === 'top') { vx = x + w / 2 - bw / 2; vy = y - bh - 2; dy = -(bh + 2); }
  else if (side === 'bottom') { vx = x + w / 2 - bw / 2; vy = y + h + 2; dy = bh + 2; }
  else if (side === 'left') { vx = x - bw - 2; vy = y + h / 2 - bh / 2; dx = -(bw + 2); }
  else if (side === 'right') { vx = x + w + 2; vy = y + h / 2 - bh / 2; dx = bw + 2; }
  else if (side === 'gap-h') { vx = x + w / 2 - bw / 2; vy = I.y + I.h + 2; dy = bh + 2; }
  else { vx = I.x + I.w + 2; vy = y + h / 2 - bh / 2; dx = bw + 2; }
  const placed = PLACED[parent.id] || (PLACED[parent.id] = []);
  const hit = (px, py) => placed.some(r => px < r[0] + r[2] && r[0] < px + bw && py < r[1] + r[3] && r[1] < py + bh);
  for (let i = 0; i < 6 && hit(vx, vy); i++) { vx += dx; vy += dy; }
  placed.push([vx, vy, bw, bh]); v.x = vx; v.y = vy;
}
function measuresOf(node, spec, withGap) {
  if (!node.layoutMode || node.layoutMode === 'NONE' || node.layoutMode === 'GRID') return;
  const b = box(node, spec);
  const [t, r, bo, l] = [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft];
  if (t > 0) measure(spec, 'band', t, b.x, b.y, b.w, t, 'top');
  if (bo > 0) measure(spec, 'band', bo, b.x, b.y + b.h - bo, b.w, bo, 'bottom');
  if (l > 0) measure(spec, 'band', l, b.x, b.y + t, l, b.h - t - bo, 'left');
  if (r > 0) measure(spec, 'band', r, b.x + b.w - r, b.y + t, r, b.h - t - bo, 'right');
  if (!withGap || node.primaryAxisAlignItems === 'SPACE_BETWEEN') return;
  const kids = node.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
  for (let i = 1; i < kids.length; i++) {
    const a = box(kids[i - 1], spec), c = box(kids[i], spec);
    if (node.layoutMode === 'HORIZONTAL' && node.layoutWrap !== 'WRAP') {
      const g = c.x - (a.x + a.w); if (g >= 1) measure(spec, 'gap', node.itemSpacing, a.x + a.w, b.y + t, g, b.h - t - bo, 'gap-h');
    } else if (node.layoutMode === 'VERTICAL') {
      const g = c.y - (a.y + a.h); if (g >= 1) measure(spec, 'gap', node.itemSpacing, b.x + l, a.y + a.h, b.w - l - r, g, 'gap-v');
    }
  }
}
function callout(spec, n, part, inst, used) {
  const p = box(part, spec), I = box(inst, spec);
  const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
  // il contenitore ha il richiamo in alto a sinistra; una parte larga come una riga lo ha a lato, una alta come una
  // colonna sopra o sotto; le altre dal bordo più vicino
  const isRoot = part.id === inst.id;
  const wide = p.w >= 0.6 * I.w, tall = p.h >= 0.6 * I.h;
  let cand = [['left', cx - I.x], ['right', I.x + I.w - cx], ['top', cy - I.y], ['bottom', I.y + I.h - cy]].sort((a, b) => a[1] - b[1]);
  const pref = isRoot ? ['top'] : wide && !tall ? ['left', 'right'] : tall && !wide ? ['top', 'bottom'] : [];
  cand = pref.map(s => cand.find(c => c[0] === s)).concat(cand.filter(c => !pref.includes(c[0])));
  const OUT = 44;
  for (const [side] of cand) {
    let along = isRoot ? I.x + 24 : side === 'left' || side === 'right' ? cy : cx;
    const span = side === 'left' || side === 'right' ? [p.y + 4, p.y + p.h - 4] : [p.x + 4, p.x + p.w - 4];
    let tries = 0; while (used[side].some(u => Math.abs(u - along) < 24) && tries < 12) { along += 24; tries++; }
    if (along > span[1] && tries) continue;
    used[side].push(along);
    const dir = { left: 'right', right: 'left', top: 'down', bottom: 'up' }[side];
    const c = docVar('callout', 'direction=' + dir).createInstance();
    const k = Object.keys(c.componentProperties).find(k => k.startsWith('number')); c.setProperties({ [k]: String(n) });
    spec.appendChild(c); c.layoutPositioning = 'ABSOLUTE'; c.name = 'richiamo ' + n;
    if (side === 'left') { const x0 = I.x - OUT; c.resize(Math.max(24, p.x - x0), 20); c.x = x0; c.y = along - 10; }
    if (side === 'right') { const x1 = I.x + I.w + OUT; c.resize(Math.max(24, x1 - (p.x + p.w)), 20); c.x = x1 - c.width; c.y = along - 10; }
    if (side === 'top') { const y0 = I.y - OUT; c.resize(20, Math.max(24, p.y - y0)); c.x = along - 10; c.y = y0; }
    if (side === 'bottom') { const y1 = I.y + I.h + OUT; c.resize(20, Math.max(24, y1 - (p.y + p.h))); c.x = along - 10; c.y = y1 - c.height; }
    return side;
  }
  return null;
}

async function anatomy(set, cfg) {
  const isSet = set.type === 'COMPONENT_SET';
  let defV = isSet ? set.defaultVariant : set;
  if (isSet && cfg.variant) {
    const want = cfg.variant; const dp = variantProps(set.defaultVariant);
    defV = set.children.find(v => { const vp = variantProps(v); return Object.keys(dp).every(k => vp[k] === (want[k] ?? dp[k])); }) || defV;
  }
  const vp = isSet ? variantProps(defV) : {};
  const block = frame('block — DOCUMENTATION · ' + set.name + ' anatomy', 'VERTICAL', { fill: '#FFFFFF', pad: [24, 32, 32, 32], gap: 20, radius: 16, stroke: '#F4C99A' });
  header(block, 'DOCUMENTATION', ORANGE, set.name + ' — anatomy');
  if (cfg.desc) para(block, cfg.desc, 'Regular', 13, '#1A1C1E', 20);
  // piastra
  const tray = frame('sample tray', 'VERTICAL', { fill: '#FAFAFB', pad: [16, 16, 16, 16], gap: 16, radius: 8, stroke: '#D9D9DE', dash: [6, 4] });
  block.appendChild(tray); tray.layoutSizingHorizontal = 'FILL';
  // allineata a sinistra: richiami e misure sono assoluti e non devono dipendere dalla larghezza finale del blocco
  const spec = frame('specimen', 'HORIZONTAL', { pad: [64, 96, 64, 96] }); spec.primaryAxisAlignItems = 'MIN';
  tray.appendChild(spec); spec.layoutSizingHorizontal = 'FILL';
  const bp = vp.breakpoint && RESP.modes.find(m => m.name === vp.breakpoint);
  if (bp) spec.setExplicitVariableModeForCollection(RESP, bp.modeId);
  const inst = defV.createInstance(); spec.appendChild(inst);
  if (cfg.props) {
    const full = {}; for (const [k, v] of Object.entries(cfg.props)) { const key = Object.keys(inst.componentProperties).find(x => x === k || x.startsWith(k + '#')); if (key) full[key] = v; }
    try { inst.setProperties(full); } catch (e) { log.push(set.name + ': props ' + e.message); }
  }
  if (cfg.width) { inst.resize(cfg.width, inst.height); }
  // a grandezza reale (commento dell'utente del 28/09: il bottone al doppio era «un coso gigante»); al doppio solo gli
  // atomi grandi come un'icona, e le misure restano quelle vere (divise per la scala)
  const S = cfg.scale || (inst.width <= 48 && inst.height <= 48 ? 2 : 1);
  if (S !== 1) inst.rescale(S);
  SCALE = S;
  spec.setSharedPluginData('anatomie', 'scale', String(S)); // per il secondo passaggio (misure.js)
  // parti
  let parts = cfg.parts;
  if (!parts) parts = [{ title: 'Contenitore', path: [] }].concat(inst.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE').slice(0, 5).map(c => ({ title: c.name, path: [c.name] })));
  const resolved = [];
  for (const p of parts) {
    const flow = inst.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
    let node = p.path ? byPath(inst, p.path) : p.find ? inst.findOne(n => n.name === p.find && n.visible) :
      p.child !== undefined ? flow[p.child] : null;
    if (!node) { log.push(set.name + ': parte non trovata ' + p.title); continue; }
    resolved.push({ ...p, node, path: p.path || pathOf(node, inst) });
  }
  // misure: contenitore (padding e gap) e parti di primo livello (padding)
  measuresOf(inst, spec, true);
  for (const r of resolved) if (r.path.length && r.node.parent.id === inst.id) measuresOf(r.node, spec, false);
  const used = { left: [], right: [], top: [], bottom: [] };
  resolved.forEach((r, i) => { r.n = i + 1; r.side = callout(spec, r.n, r.node, inst, used); if (!r.side) log.push(set.name + ': richiamo ' + r.n + ' senza posto'); });
  // legenda
  const leg = frame('legenda misure', 'HORIZONTAL', { gap: 16 });
  for (const [lab, col] of [['padding', PINK], ['gap', BLUE]]) {
    const g = frame(lab, 'HORIZONTAL', { gap: 6 }); g.counterAxisAlignItems = 'CENTER';
    const sw = frame('sw', null); sw.resize(12, 12); sw.fills = solid(col, 0.3); sw.strokes = solid(col); sw.cornerRadius = 2;
    g.appendChild(sw); g.appendChild(text(lab, 'Regular', 11, '#5D5E61', 14)); leg.appendChild(g);
  }
  const note = [bp ? 'anteprima al modo Responsive ' + bp.name : '', S !== 1 ? 'ingrandita ' + S + '×, misure reali' : ''].filter(Boolean).join(' · ');
  if (note) { const g = frame('modo', 'HORIZONTAL'); g.appendChild(text(note, 'Italic', 11, '#5D5E61', 14)); leg.appendChild(g); }
  tray.appendChild(leg);
  // parti
  const grid = frame('parts', 'HORIZONTAL', { gap: 32 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 24;
  block.appendChild(grid); grid.layoutSizingHorizontal = 'FILL';
  const colW = cfg.colW || 330;
  for (const r of resolved) {
    const pf = frame('part ' + r.n, 'VERTICAL', { gap: 6 }); grid.appendChild(pf);
    pf.resize(colW, 10); pf.layoutSizingHorizontal = 'FIXED'; pf.layoutSizingVertical = 'HUG';
    para(pf, r.n + ' · ' + r.title, 'Semi Bold', 13, '#1A1C1E', 18);
    const chips = await chipsFor(set, defV, r.path, r.path.length === 0);
    if (chips.length) {
      const row = frame('props', 'HORIZONTAL', { gap: 4 }); row.layoutWrap = 'WRAP'; row.counterAxisSpacing = 4;
      pf.appendChild(row); row.layoutSizingHorizontal = 'FILL';
      for (const c of chips) row.appendChild(chip(c));
    }
    if (r.text) para(pf, r.text, 'Regular', 12, '#3D3E42', 18);
  }
  const W = Math.max(W_MIN, inst.width + 192 + 32 + 64); SCALE = 1;
  block.resize(W, block.height); block.primaryAxisSizingMode = 'AUTO';
  block.layoutSizingHorizontal = 'FIXED';
  return { block, parts: resolved.length, inst };
}

// ── una section: smonta le coppie vecchie, rifà coppie e colonna ──
async function run(CASI) {
  log = [];
  const sec = await figma.getNodeByIdAsync(CASI.section);
  let page = sec; while (page.type !== 'PAGE') page = page.parent;
  await figma.setCurrentPageAsync(page);
  // ── la section: smonta le coppie vecchie, rifà coppie e colonna ──
  // CASI.solo: rifà solo queste coppie e lascia le altre come sono (per le section con molti moduli, che in una chiamata
  // sola andrebbero oltre i 60 s)
  const SOLO = CASI.solo || null;
  for (const p of sec.children.filter(c => c.name.startsWith('pair · ') && (!SOLO || SOLO.includes(c.name.slice(7))))) {
    const s = p.findOne(n => n.type === 'COMPONENT_SET' || n.type === 'COMPONENT');
    if (s) { const w = s.width, h = s.height; sec.appendChild(s); if (s.layoutSizingHorizontal !== 'HUG' || s.layoutSizingVertical !== 'HUG') s.resize(w, h); }
    p.remove();
  }
  const guides = sec.children.filter(c => c.name.startsWith('guide · '));
  const x0 = guides.length ? Math.max(...guides.map(g => g.x + g.width)) + 160 : 160;
  const comps = sec.children.filter(c => (c.type === 'COMPONENT_SET' || c.type === 'COMPONENT') && !c.name.startsWith('.doc/'));
  const order = CASI.ordine ? CASI.ordine.map(n => comps.find(c => c.name === n)).filter(Boolean).concat(comps.filter(c => !CASI.ordine.includes(c.name))) : comps.sort((a, b) => a.y - b.y || a.x - b.x);
  const done = [];
  for (const set of order) {
    const cfg = (CASI.componenti || {})[set.name] || {};
    if (cfg.skip || (SOLO && !SOLO.includes(set.name))) continue;
    const pair = frame('pair · ' + set.name, 'HORIZONTAL', { gap: 40 }); pair.counterAxisAlignItems = 'MIN';
    sec.appendChild(pair); pair.x = x0; pair.y = 0;
    const a = await anatomy(set, cfg); pair.appendChild(a.block);
    const tier = tierOf(set.name);
    const tb = frame('block — ' + tier + ' · ' + set.name, 'VERTICAL', { fill: '#FBFAFF', pad: [24, 32, 32, 32], gap: 20, radius: 16, stroke: '#DCD3FF' });
    header(tb, tier, TIER_COL[tier], set.name);
    // il set tiene la misura che aveva nella section: dentro un auto-layout verrebbe stirato (FILL) e la griglia si schiaccia
    const sz = { w: set.width, h: set.height, sh: set.layoutSizingHorizontal, sv: set.layoutSizingVertical };
    pair.appendChild(tb); tb.appendChild(set);
    set.layoutSizingHorizontal = sz.sh === 'HUG' ? 'HUG' : 'FIXED'; set.layoutSizingVertical = sz.sv === 'HUG' ? 'HUG' : 'FIXED';
    if (sz.sh !== 'HUG' || sz.sv !== 'HUG') set.resize(sz.sh === 'HUG' ? set.width : sz.w, sz.sv === 'HUG' ? set.height : sz.h);
    done.push([set.name, a.parts, Math.round(pair.width), Math.round(pair.height)]);
  }
  // in colonna, nell'ordine di CASI.ordine se c'è, altrimenti in quello di comparsa
  const pairs = sec.children.filter(c => c.name.startsWith('pair · '));
  const names = order.map(c => c.name).concat(pairs.map(p => p.name.slice(7)).filter(n => !order.some(c => c.name === n)).sort());
  const rank = n => { const i = (CASI.ordine || []).indexOf(n.name.slice(7)); return i < 0 ? 100 + names.indexOf(n.name.slice(7)) : i; };
  pairs.sort((a, b) => rank(a) - rank(b) || a.y - b.y);
  let y = 160;
  for (const p of pairs) { p.x = x0; p.y = y; y += p.height + 120; }
  // il resto (anteprime, piastre di tipografia) sotto le coppie, in fila
  let xr = x0;
  for (const n of sec.children.filter(c => !c.name.startsWith('pair · ') && !c.name.startsWith('guide · '))) {
    n.x = xr; n.y = y; xr += n.width + 80;
  }
  const right = Math.max(...sec.children.map(c => c.x + c.width)) + 160;
  const bottom = Math.max(...sec.children.map(c => c.y + c.height)) + 160;
  sec.resizeWithoutConstraints(right, bottom);
  return { section: sec.name, done, log, size: [Math.round(sec.width), Math.round(sec.height)] };
}
const esiti = [];
for (const C of LISTA) esiti.push(await run(C));
return JSON.stringify(esiti);
