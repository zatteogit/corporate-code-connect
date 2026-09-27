// Sezione «Anatomia» di una scheda Foundations, come quella della 07 · Bottone (CODA 4.404, 27/09).
// Da incollare in use_figma cambiando solo CASO. Ripetibile: la sezione si riconosce dal nome e si rifà.
//
// Clona l'Anatomia della 07 (intestazione, piastra «Specimen», richiami, legenda delle parti), mette nella piastra
// istanze vere dei componenti e posa i richiami numerati accanto alle parti, trovate per percorso di nomi dentro
// l'istanza. I numeri delle descrizioni (stili, altezze, raggi) si leggono dai nodi: la prosa scritta a mano è solo il
// riferimento al kit.
const TEMPLATE = '16496:77124'; // Anatomia della 07
const CASI = {
  card: {
    sheet: '16315:119374', after: 'Frame', header: 'Struttura della card',
    caption: 'Card simple text e card simple reactive con richiami numerati',
    specimens: [
      { main: '4158:37041', width: 360, parts: [
        { n: 1, path: [], side: 'right', at: 0.5 },
        { n: 2, path: ['top', 'meta', 'date'], side: 'left' },
        { n: 3, path: ['body', 'title'], side: 'left' },
        { n: 4, path: ['body', 'abstract'], side: 'left' },
        { n: 5, path: ['bottom', 'cta-wrap', '.atom-button'], side: 'left' },
      ] },
      { main: '2637:390', width: 336, parts: [{ n: 6, image: true, side: 'right' }] },
    ],
    legend: async (q) => [
      ['Contenitore', `\`.card\`: fondo bianco, raggio ${q.radius(0)}, ombra \`0 3px 24px\` al 12 %${q.effect(0) ? ' (stile ' + q.effect(0) + ')' : ''}, nessun bordo. Padding ${q.pad(0)}: il \`.card-body\` 16/16/8 e il \`.card-footer\` 8/16/16 fanno un solo stacco da 16 fra corpo e piede.`],
      ['Meta', `\`.card-date\` (${q.style(0, ['top', 'meta', 'date'])}), \`#5D5E61\`, in una riga da 24 che detta il \`.card-wrap\`; il \`.tag.tag-dot\` segue a 16,5 (12 di margine più il glifo spazio).`],
      ['Titolo', `\`.card-title\`, stile ${q.style(0, ['body', 'title'])}; ${q.gap(0, ['body'])} di margine sotto (\`--bs-card-title-spacer-y\`).`],
      ['Testo', `\`.card-text\`, stile ${q.style(0, ['body', 'abstract'])}, senza interlettera: il \`p\` della card non porta classi \`.fs-*\`.`],
      ['CTA', `${q.main(0, ['bottom', 'cta-wrap', '.atom-button'])}, alto ${q.h(0, ['bottom', 'cta-wrap', '.atom-button'])}. Quando le card si pareggiano resta in fondo.`],
      ['Immagine', `\`.picture-wrap\`: raggio 16 16 0 0 e \`overflow: hidden\`. Il rapporto è un asse del componente (16:9, 1:1, 4:3, 3:2, 9:10).`],
    ],
  },
  textarea: {
    sheet: '17897:4125', after: 'title', header: 'Struttura del componente',
    caption: 'A riposo e a fuoco, con richiami numerati',
    specimens: [
      { main: '7530:4211', width: 334, parts: [
        { n: 1, path: ['label'], side: 'left' },
        { n: 3, path: ['wrap', 'text-area', 'value'], side: 'left' },
        { n: 4, path: ['supporting-text'], side: 'left' },
      ] },
      { main: '7530:4213', width: 334, parts: [{ n: 2, path: ['wrap', 'text-area'], side: 'right' }] },
    ],
    legend: async (q) => [
      ['Etichetta', `\`.form-label\`, stile ${q.style(0, ['label'])}, \`#5D5E61\`; ${q.gap(0, [])} sopra il campo.`],
      ['Campo', `\`textarea.form-control\`: bordo intero e raggio ${q.radius(1, ['wrap', 'text-area'])} (l’input ha solo il bordo sotto e raggio 0). ${q.stroke(0, ['wrap', 'text-area'])} px a riposo, ${q.stroke(1, ['wrap', 'text-area'])} px a fuoco (\`#0047BB\`), in errore e da valido; da disabilitata 2 px tratteggiato \`#C6C6C9\`.`],
      ['Valore e segnaposto', `Stile ${q.style(0, ['wrap', 'text-area', 'value'])}; l’esempio ha tre righe, campo alto ${q.h(0, ['wrap', 'text-area'])}.`],
      ['Testo di supporto', `\`.form-text\`, stile ${q.style(0, ['supporting-text'])}, corsivo, \`#5D5E61\`; ${q.gap(0, [], 1)} sotto il campo. Negli stati diventa il messaggio di errore o di conferma.`],
    ],
  },
  selection: {
    sheet: '17897:4126', after: 'title', header: 'Struttura del componente',
    caption: 'Gruppo di radio e gruppo di checkbox, con richiami numerati',
    specimens: [
      { main: '7527:10749', width: 360, parts: [
        { n: 1, path: ['Legend'], side: 'left' },
        { n: 2, find: '.atom-selection-element', side: 'left' },
        { n: 3, findText: 'Label', side: 'right' },
        { n: 4, path: ['wrap'], side: 'bottom', at: 0.1 },
      ] },
      { main: '7527:10785', width: 360, parts: [{ n: 2, find: '.atom-selection-element', side: 'left' }] },
    ],
    legend: async (q) => [
      ['Legenda', `Il titolo del gruppo, stile ${q.style(0, ['Legend'])}; ${q.gap(0, [])} sopra le voci.`],
      ['Controllo', `\`.form-check-input\` ${q.find(0, '.atom-selection-element')}. Radio: cerchio bianco con un pallino da 12 \`#0047BB\` quando è scelto. Checkbox: raggio 4,5 (0,25 em), e scelta si riempie di \`#0047BB\`. Da disabilitato è un’opacità 0,5 su controllo ed etichetta.`],
      ['Etichetta', `\`.form-check-label\`, stile ${q.styleText(0, 'Label')}, a 26 dal bordo del gruppo.`],
      ['Gruppo', `Voci a ${q.gap(0, ['wrap'])} in verticale. In orizzontale (variante orientation) la library mette 24; il kit ha .form-check-inline con margin-right 16 più il glifo spazio fra due inline-block, e nessuna pagina del kit la usa: residuo nominato.`],
    ],
  },
};
const CASO = 'card'; // 'card' | 'textarea' | 'selection'
const C = CASI[CASO];
const M = 56; // margine attorno all'istanza, dove stanno i richiami

const page = await figma.getNodeByIdAsync('16272:4213');
await figma.setCurrentPageAsync(page);
const sheet = await figma.getNodeByIdAsync(C.sheet);
const tpl = await figma.getNodeByIdAsync(TEMPLATE);
const fonts = new Map();
for (const t of tpl.findAll(n => n.type === 'TEXT')) for (const f of t.getRangeAllFontNames(0, t.characters.length)) fonts.set(f.family + '|' + f.style, f);
for (const f of fonts.values()) await figma.loadFontAsync(f);

for (const c of sheet.children.filter(c => c.name === 'Anatomia')) c.remove();
const sec = tpl.clone();
const afterIdx = sheet.children.findIndex(c => c.name === C.after);
sheet.insertChild(afterIdx + 1, sec);
if (sheet.layoutMode !== 'NONE') sec.layoutSizingHorizontal = 'FILL';
sec.findOne(n => n.type === 'TEXT' && n.parent.name === 'section-header').characters = C.header;
const plate = sec.findOne(n => n.name === 'specimen-plate');
const hdr = plate.findOne(n => n.name === 'plate-header');
hdr.children[1].characters = C.caption;
const row = plate.findOne(n => n.name === 'anatomy-row');
const markerProto = row.findOne(n => n.type === 'FRAME' && n.children.length === 1 && n.children[0].type === 'TEXT').clone();
page.appendChild(markerProto); // fuori dalla riga, che si svuota
// il tratteggio si prende dalla linea della 07 per id: un findOne sul VECTOR della riga trova la freccia del bottone
const lineProto = await figma.getNodeByIdAsync('16496:77141');
const stroke = { strokes: lineProto.strokes, weight: lineProto.strokeWeight, dash: lineProto.dashPattern, cap: lineProto.strokeCap };
for (const c of [...row.children]) c.remove();
row.itemSpacing = 64;

const pathFind = (root, path) => { let cur = root; for (const seg of path) { cur = cur.findOne(n => n.name === seg); if (!cur) return null; } return cur; };
const insts = [];
for (const sp of C.specimens) {
  const main = await figma.getNodeByIdAsync(sp.main);
  const inst = main.createInstance();
  inst.resize(sp.width, inst.height);
  const box = figma.createFrame(); box.name = 'specimen'; box.fills = []; box.clipsContent = false;
  row.appendChild(box);
  box.appendChild(inst); inst.x = M; inst.y = M;
  box.resize(inst.width + 2 * M, inst.height + 2 * M);
  insts.push(inst);
  const bb = box.absoluteBoundingBox;
  for (const p of sp.parts) {
    let t = p.image ? inst.findOne(n => 'fills' in n && Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE')) :
      p.find ? inst.findOne(n => n.name === p.find) :
      p.findText ? inst.findOne(n => n.type === 'TEXT' && n.name.startsWith(p.findText)) : pathFind(inst, p.path);
    if (!t) throw new Error('parte non trovata: ' + JSON.stringify(p));
    const a = t.absoluteBoundingBox;
    const r = { x: a.x - bb.x, y: a.y - bb.y, w: a.width, h: a.height };
    const at = p.at == null ? 0.5 : p.at;
    const mk = markerProto.clone(); box.appendChild(mk); mk.children[0].characters = String(p.n);
    const ln = figma.createLine(); box.appendChild(ln); ln.strokes = stroke.strokes; ln.strokeWeight = stroke.weight; ln.dashPattern = stroke.dash; ln.strokeCap = stroke.cap;
    if (p.side === 'left') { const y = r.y + r.h * at; mk.x = 4; mk.y = y - 10; ln.x = 24; ln.y = y; ln.resize(Math.max(1, r.x - 24), 0); }
    if (p.side === 'right') { const y = r.y + r.h * at; mk.x = box.width - 24; mk.y = y - 10; ln.x = r.x + r.w; ln.y = y; ln.resize(Math.max(1, box.width - 24 - (r.x + r.w)), 0); }
    if (p.side === 'top') { const x = r.x + r.w * at; mk.x = x - 10; mk.y = 4; ln.resize(Math.max(1, r.y - 24), 0); ln.rotation = -90; ln.x = x; ln.y = 24; }
    if (p.side === 'bottom') { const x = r.x + r.w * at; mk.x = x - 10; mk.y = box.height - 24; ln.resize(Math.max(1, box.height - 24 - (r.y + r.h)), 0); ln.rotation = -90; ln.x = x; ln.y = r.y + r.h; }
    mk.name = 'callout ' + p.n; ln.name = 'leader ' + p.n;
  }
}
markerProto.remove();

// valori letti dai nodi, per la legenda
const styleName = async n => { const s = n && typeof n.textStyleId === 'string' && n.textStyleId ? await figma.getStyleByIdAsync(n.textStyleId) : null; return s ? s.name.replace(/^\.component\//, '.component/') + ' (' + s.fontSize + '/' + s.fontName.style + ')' : '—'; };
const firstText = n => n.type === 'TEXT' ? n : n.findOne(x => x.type === 'TEXT');
const cache = {};
const pre = async () => {
  const q = {};
  q.radius = (i, p = []) => { const n = pathFind(insts[i], p); return n.topLeftRadius === n.bottomRightRadius ? n.topLeftRadius : [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join(' '); };
  q.pad = (i) => { const n = insts[i]; const top = n.children[0]; return `${top.y} sopra e ${n.width - top.x - top.width} ai lati`; };
  q.h = (i, p) => Math.round(pathFind(insts[i], p).height * 100) / 100;
  q.stroke = (i, p) => { const n = pathFind(insts[i], p); return n.strokeTopWeight != null ? n.strokeTopWeight : n.strokeWeight; };
  q.gap = (i, p, k = 0) => { const n = pathFind(insts[i], p); const kids = n.children.filter(c => c.visible); const a = kids[k], b = kids[k + 1]; return b ? Math.round((b.y - a.y - a.height) * 100) / 100 : n.itemSpacing; };
  for (const [i, inst] of insts.entries()) {
    cache['e' + i] = inst.effectStyleId ? (await figma.getStyleByIdAsync(inst.effectStyleId)).name : '';
  }
  q.effect = i => cache['e' + i];
  q._styles = {};
  return q;
};
const q = await pre();
// stili e main risolti prima (la legenda è sincrona)
const sty = {}, mains = {};
for (const sp of C.specimens.keys()) {
  for (const p of [['label'], ['body', 'title'], ['body', 'abstract'], ['top', 'meta', 'date'], ['wrap', 'text-area', 'value'], ['supporting-text'], ['Legend']]) {
    const n = pathFind(insts[sp], p); if (n) sty[sp + ':' + p.join('/')] = await styleName(firstText(n));
  }
  const lab = insts[sp].findOne(n => n.type === 'TEXT' && n.name.startsWith('Label'));
  if (lab) sty[sp + ':text:Label'] = await styleName(lab);
  const btn = pathFind(insts[sp], ['bottom', 'cta-wrap', '.atom-button']);
  if (btn) { const m = await btn.getMainComponentAsync(); mains[sp] = '`.atom-button` ' + m.name.replace(/, /g, ' · '); }
  const se = insts[sp].findOne(n => n.name === '.atom-selection-element');
  if (se) mains['se' + sp] = Math.round(se.width) + '×' + Math.round(se.height);
}
q.style = (i, p) => sty[i + ':' + p.join('/')] || '—';
q.styleText = (i, k) => sty[i + ':text:' + k] || '—';
q.main = (i) => mains[i] || '—';
q.find = (i) => mains['se' + i] || '—';

const legend = await C.legend(q);
const parts = sec.findOne(n => n.name === 'parts');
const partProto = parts.children[0].clone();
for (const c of [...parts.children]) c.remove();
parts.layoutWrap = 'WRAP'; parts.counterAxisSpacing = 32;
const used = [...new Set(C.specimens.flatMap(s => s.parts.map(p => p.n)))].sort((a, b) => a - b);
for (const n of used) {
  const [title, body] = legend[n - 1];
  const pp = partProto.clone(); parts.appendChild(pp); pp.name = 'part-' + n;
  pp.children[0].characters = n + ' · ' + title;
  pp.children[1].characters = body;
  pp.resize(410, pp.height); pp.layoutSizingHorizontal = 'FIXED';
}
partProto.remove();
return { section: sec.id, specimens: insts.map(i => i.id), parts: used.length, h: Math.round(sec.height), legend: legend.map(l => l[0] + ': ' + l[1]) };
