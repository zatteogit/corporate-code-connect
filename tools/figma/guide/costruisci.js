// Costruttore delle guide di famiglia (in use_figma). Non si lancia così com'è: `node tools/figma/guide/componi.mjs <chiavi>`
// sostituisce /*GUIDE*/ con le guide scelte da contenuti.mjs e stampa lo script da passare a use_figma.
//
// Una guida `nuova` è un frame da 1440 messo a sinistra dei set della sua section (impaginazione di Poste.it): intestazione, «In breve» (classi del kit,
// varianti e proprietà lette dai componenti della section), poi i capitoli. Una guida `esistente` è una scheda già
// fatta (le ex 06-11 della Foundations): se ne riscrivono i testi indicati, si tolgono i nodi indicati e si aggiungono
// i capitoli in coda. Ripetibile: una guida nuova già costruita (stesso nome nella section) viene rifatta da capo, e i
// capitoli aggiunti a una scheda esistente si riconoscono dal nome `guide-chapter/…` e si rifanno.
// I pezzi sono i componenti `.doc/*` della page Extra (section documentation).

const GUIDE = /*GUIDE*/[];
const PAGE = /*PAGE*/null;

const DOC = { header: '18611:1340', heading: '18611:1347', text: '18611:1351', doCard: '18611:1394', dontCard: '18611:1411', callout: '18611:1425' };
const SHEET_MODEL = '17897:4122'; // la guida del bottone: fondo e larghezza della scheda
const W = 1440, PAD = 64, INNER = W - 2 * PAD;

if (PAGE) await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(PAGE));
const C = {};
for (const [k, id] of Object.entries(DOC)) C[k] = await figma.getNodeByIdAsync(id);
for (const c of Object.values(C)) for (const t of c.findAllWithCriteria({ types: ['TEXT'] }))
  for (const s of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(s.fontName);
const tTitle = C.text.findAllWithCriteria({ types: ['TEXT'] })[0], tBody = C.text.findAllWithCriteria({ types: ['TEXT'] })[1];
const STYLE_TITLE = tTitle.textStyleId, STYLE_BODY = tBody.textStyleId, FILL_TEXT = tBody.fills;
const LINE = C.heading.findOne(n => n.type === 'RECTANGLE').fills;
const model = await figma.getNodeByIdAsync(SHEET_MODEL);

function prop(inst, name, value) {
  const key = Object.keys(inst.componentProperties).find(k => k === name || k.startsWith(name + '#'));
  if (!key) throw new Error(`${inst.name}: manca la proprietà ${name}`);
  inst.setProperties({ [key]: value });
}
async function txt(parent, s, style, w) {
  const t = figma.createText();
  await t.setTextStyleIdAsync(style);
  t.fills = FILL_TEXT;
  t.characters = s;
  parent.appendChild(t);
  t.resize(w, t.height); t.textAutoResize = 'HEIGHT';
  return t;
}
async function setChars(node, s) {
  for (const seg of node.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(seg.fontName);
  node.characters = s;
}
function body(name) {
  const f = figma.createAutoLayout('VERTICAL', { name, itemSpacing: 32, paddingLeft: PAD, paddingRight: PAD, paddingBottom: 48 });
  f.fills = [];
  return f;
}
function row(parent, name, gap = 32) {
  const r = figma.createAutoLayout('HORIZONTAL', { name, itemSpacing: gap });
  r.fills = []; parent.appendChild(r); r.layoutSizingHorizontal = 'FILL';
  return r;
}
function textBlock(parent, title, text, w) {
  const i = C.text.createInstance(); parent.appendChild(i);
  prop(i, 'title', title); prop(i, 'body', text);
  i.layoutSizingHorizontal = 'FIXED'; i.resize(w, i.height); i.layoutSizingVertical = 'HUG';
  return i;
}
async function table(parent, head, rows) {
  const t = figma.createAutoLayout('VERTICAL', { name: 'table', itemSpacing: 0 });
  t.fills = []; parent.appendChild(t); t.layoutSizingHorizontal = 'FILL';
  const ws = [340, 420, INNER - 340 - 420 - 48];
  for (const [i, cells] of [head, ...rows].entries()) {
    const r = figma.createAutoLayout('HORIZONTAL', { name: i ? 'row' : 'table-header', itemSpacing: 24, paddingTop: 12, paddingBottom: 12 });
    r.fills = []; t.appendChild(r); r.layoutSizingHorizontal = 'FILL';
    r.strokes = LINE; r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1;
    for (const [j, c] of cells.entries()) await txt(r, c, i ? STYLE_BODY : STYLE_TITLE, ws[j]);
  }
  return t;
}
function card(parent, kind, caption) {
  const i = (kind === 'do' ? C.doCard : C.dontCard).createInstance(); parent.appendChild(i);
  prop(i, 'caption', caption);
  const slot = i.findOne(n => n.type === 'SLOT');
  if (slot) { for (const c of [...slot.children]) c.remove(); slot.visible = false; }
  i.layoutSizingHorizontal = 'FILL';
  return i;
}
async function chapter(sheet, ch, n) {
  const h = C.heading.createInstance(); sheet.appendChild(h);
  h.name = `guide-chapter/${n}/heading`;
  prop(h, 'title', ch.title);
  if (ch.lead) prop(h, 'lead', ch.lead); else prop(h, 'has-lead', false);
  h.layoutSizingHorizontal = 'FILL';
  const b = body(`guide-chapter/${n}/body`); sheet.appendChild(b); b.layoutSizingHorizontal = 'FILL';
  for (const bl of ch.blocks) {
    if (bl.type === 'text') {
      const r = row(b, 'text-row');
      for (const [t, s] of bl.items) textBlock(r, t, s, bl.items.length === 1 ? INNER : (INNER - 32 * (bl.items.length - 1)) / bl.items.length);
    } else if (bl.type === 'table') {
      await table(b, ['Configurazione', 'Pagine del kit HTML', 'Perché'], bl.rows);
    } else if (bl.type === 'callout') {
      const i = C.callout.createInstance(); b.appendChild(i); prop(i, 'text', bl.text); i.layoutSizingHorizontal = 'FILL';
    } else if (bl.type === 'dodont') {
      for (const [d, x] of bl.pairs) { const r = row(b, 'do-dont', 24); card(r, 'do', d); card(r, 'dont', x); }
    } else if (bl.type === 'buone') {
      textBlock(b, 'Buone pratiche', bl.items.map(s => '— ' + s).join('\n'), INNER);
    }
  }
}
function defsOf(n) {
  const owner = n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET' ? n.parent : n;
  try { return owner.componentPropertyDefinitions; } catch (e) { return {}; }
}
function inBreve(section, extra) {
  const comps = section.children.filter(n => n.type === 'COMPONENT_SET' || n.type === 'COMPONENT');
  const v = [], p = [];
  for (const c of comps) {
    const d = defsOf(c), axes = [], props = [];
    for (const [k, def] of Object.entries(d)) {
      const nm = k.split('#')[0];
      if (def.type === 'VARIANT') { if (def.variantOptions.length > 1) axes.push(`${nm} (${def.variantOptions.join(' · ')})`); }
      else props.push(nm + (def.type === 'SLOT' ? ' [slot]' : def.type === 'INSTANCE_SWAP' ? ' [scambio]' : ''));
    }
    v.push(`${c.name}: ${axes.length ? axes.join(', ') : '—'}`);
    if (props.length) p.push(`${c.name}: ${props.join(', ')}`);
  }
  return { v: v.join('\n'), p: p.join('\n') || '—', names: comps.map(c => c.name) };
}

// Impaginazione come su Poste.it: le guide in colonna a sinistra, i componenti a destra. Ripetibile: i set si spostano
// solo se stanno ancora dentro la colonna delle guide.
function placeLeft(section) {
  const guides = section.children.filter(c => c.name.startsWith('guide · '));
  const others = section.children.filter(c => !c.name.startsWith('guide · '));
  const col = 160 + W + 160;
  if (others.length) {
    const minX = Math.min(...others.map(c => c.x));
    if (minX < col) for (const c of others) c.x += col - minX;
  }
  let y = 160;
  for (const g of guides) { g.x = 160; g.y = y; y += Math.round(g.height) + 160; }
  const right = Math.max(...section.children.map(c => c.x + c.width));
  const bottom = Math.max(...section.children.map(c => c.y + c.height));
  section.resizeWithoutConstraints(Math.round(right + 160), Math.round(bottom + 160));
}

const out = [];
for (const g of GUIDE) {
  if (g.sheet) {
    // scheda esistente
    const sheet = await figma.getNodeByIdAsync(g.sheet);
    if (g.name) sheet.name = g.name;
    const miss = [];
    for (const [id, s] of Object.entries(g.edits || {})) { const n = await figma.getNodeByIdAsync(id); if (n && n.type === 'TEXT') await setChars(n, s); else miss.push(id); }
    for (const id of g.remove || []) { const n = await figma.getNodeByIdAsync(id); if (n) n.remove(); }
    for (const c of [...sheet.children]) if (c.name.startsWith('guide-chapter/')) c.remove();
    for (const [i, ch] of (g.chapters || []).entries()) {
      const before = ch.before ? sheet.children.findIndex(c => c.name === ch.before) : -1;
      const n0 = sheet.children.length;
      await chapter(sheet, ch, i + 1);
      if (before >= 0) { const added = sheet.children.slice(n0); added.forEach((c, k) => sheet.insertChild(before + k, c)); }
    }
    if (sheet.parent.type === 'SECTION') placeLeft(sheet.parent);
    out.push({ guide: g.key, id: sheet.id, h: Math.round(sheet.height), miss });
    continue;
  }
  // guida nuova
  const section = await figma.getNodeByIdAsync(g.section);
  for (const c of [...section.children]) if (c.name === g.name) c.remove();
  const info = inBreve(section);
  const sheet = figma.createAutoLayout('VERTICAL', { name: g.name, itemSpacing: 0 });
  sheet.fills = model.fills;
  section.appendChild(sheet);
  sheet.resize(W, sheet.height); sheet.counterAxisSizingMode = 'FIXED'; sheet.primaryAxisSizingMode = 'AUTO';
  const hd = C.header.createInstance(); sheet.appendChild(hd); hd.layoutSizingHorizontal = 'FILL';
  prop(hd, 'title', g.title); prop(hd, 'lead', g.lead);
  const hb = C.heading.createInstance(); sheet.appendChild(hb); hb.layoutSizingHorizontal = 'FILL';
  hb.name = 'guide-in-breve/heading';
  prop(hb, 'title', 'In breve'); prop(hb, 'lead', 'Componenti della section: ' + info.names.join(' · ') + (g.moduli ? '. Moduli che li usano: ' + g.moduli + '.' : '.'));
  const b = body('guide-in-breve/body'); sheet.appendChild(b); b.layoutSizingHorizontal = 'FILL';
  const r = row(b, 'meta');
  const w3 = (INNER - 64) / 3;
  textBlock(r, 'Classi del kit HTML', g.classi, w3);
  textBlock(r, 'Varianti', info.v, w3);
  textBlock(r, 'Proprietà', info.p, w3);
  for (const [i, ch] of g.chapters.entries()) await chapter(sheet, ch, i + 1);
  placeLeft(section);
  out.push({ guide: g.key, id: sheet.id, h: Math.round(sheet.height), sec: [Math.round(section.width), Math.round(section.height)] });
}
// fila delle section della page, a 400 l'una dall'altra
if (PAGE) {
  const secs = figma.currentPage.children.filter(n => n.type === 'SECTION').sort((a, b) => a.x - b.x);
  let x = 0; for (const s of secs) { s.x = x; s.y = 0; x += s.width + 400; }
}
return out;
