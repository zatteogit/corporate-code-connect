// Sezione «Anatomia» di una scheda Foundations, come quella della 07 · Bottone (CODA 4.404, 27/09).
// Da incollare in use_figma cambiando solo CASO. Ripetibile: la sezione si riconosce dal nome e si rifà.
//
// Clona l'Anatomia della 07 (intestazione, piastra «Specimen», richiami, legenda delle parti), mette nella piastra
// istanze vere dei componenti e posa i richiami numerati accanto alle parti, trovate per percorso di nomi dentro
// l'istanza. I numeri delle descrizioni (stili, altezze, raggi) si leggono dai nodi: la prosa scritta a mano è solo il
// riferimento al kit.
const TEMPLATE_SHEET = '17897:4122'; // 07 · Bottone: la sua sezione Anatomia fa da modello
const CASI = {
  button: {
    sheet: '17897:4122', after: 'Utilizzo', header: 'Struttura del componente',
    caption: 'Primary con icona iniziale e secondary con icona finale, con richiami numerati',
    specimens: [
      { main: '4408:11913', parts: [
        { n: 1, path: [], side: 'top', at: 0.5 },
        { n: 2, pick: i => i.children.find(c => c.type === 'INSTANCE' && c.visible), side: 'left' },
        { n: 3, path: ['label', 'Label'], side: 'bottom' },
      ] },
      { main: '4408:11993', props: { 'has-leading-icon': false, 'has-trailing-icon': true }, parts: [
        { n: 4, pick: i => i.children.filter(c => c.type === 'INSTANCE' && c.visible).pop(), side: 'right' },
        { n: 5, path: [], side: 'top', at: 0.35 },
      ] },
    ],
    legend: async (q) => [
      ['Contenitore', `\`.btn\`: altezza dichiarata ${q.h(0, [])} (\`.btn-sm\` 38, prop \`size\`), raggio ${q.radius(0)}, padding ${q.padX(0)} ai lati con ${q.gap(0, [])} fra icona ed etichetta. Senza etichetta (\`icon-only\`) è il tondo \`.btn-cta\` 46 × 46.`],
      ['Icona iniziale', `${q.iconW(0)} × ${q.iconW(0)}, istanza della library delle icone, scelta con \`icon-type\` e accesa con \`has-leading-icon\`. Prende il colore dell'etichetta.`],
      ['Etichetta', `Stile ${await q.style(0, ['label', 'Label'])}, su una riga: il \`.btn\` ha l'altezza dichiarata e non va a capo.`],
      ['Icona finale', `La stessa icona dopo l'etichetta, con \`has-trailing-icon\`. Nel kit si usano tutte e due: «Approfondisci», per esempio, ha l'icona finale 19 volte e quella iniziale 5.`],
      ['Bordo', `Solo \`secondary\`: ${q.stroke(1, [])} px interno, compreso nel padding (il kit ha 14 + 2). \`primary\` e \`primary-accent\` sono pieni; da disabilitati tutti i tipi vanno a fondo e bordo trasparenti con testo \`#C6C6C9\`.`],
    ],
  },
  input: {
    sheet: '17897:4124', after: 'title', header: 'Struttura del componente',
    caption: 'Con prefisso a riposo e con suffisso a fuoco, con richiami numerati',
    specimens: [
      { main: '7525:124845', width: 360, parts: [
        { n: 1, path: ['label'], side: 'left' },
        { n: 2, find: 'prefix', side: 'left' },
        { n: 3, find: 'placeholder text', side: 'right' },
        { n: 4, path: ['supporting-text'], side: 'left' },
      ] },
      { main: '7530:42634', width: 360, parts: [
        { n: 5, path: ['field'], side: 'right', at: 1 },
        { n: 6, find: 'suffix', side: 'top' },
      ] },
    ],
    legend: async (q) => [
      ['Etichetta', `\`.form-label\`, stile ${await q.style(0, ['label'])}, \`#5D5E61\`; ${q.gap(0, [])} sopra il campo. Negli stati prende l'icona di stato a sinistra.`],
      ['Prefisso', `\`.input-group-text\` prima del valore, stile ${await q.style(0, ['field'], 'prefix')}; prop \`prefix/suffix=prefix\`.`],
      ['Valore e segnaposto', `Stile ${await q.style(0, ['field'], 'placeholder text')}, su una riga: un \`input\` non va a capo, il campo ritaglia.`],
      ['Testo di supporto', `\`.form-text\`, stile ${await q.style(0, ['supporting-text'])}, corsivo, \`#5D5E61\`; ${q.gap(0, [], 1)} sotto il campo. Negli stati diventa il messaggio di errore o di conferma.`],
      ['Campo', `\`.form-control\`: alto ${q.h(0, ['field'])} per dichiarazione, solo bordo inferiore e raggio 0. ${q.strokeB(0, ['field'])} px \`#909194\` a riposo, ${q.strokeB(1, ['field'])} px \`#0047BB\` a fuoco; da disabilitato 2 px tratteggiato \`#C6C6C9\`.`],
      ['Suffisso', `Come il prefisso, dopo il valore; prop \`prefix/suffix=suffix\`.`],
    ],
  },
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
      ['Contenitore', `\`.card\`: fondo bianco, raggio ${q.radius(0)}, ombra \`0 3px 24px\` al 12 %${(await q.effect(0)) ? ' (stile ' + (await q.effect(0)) + ')' : ''}, nessun bordo. Padding ${q.pad(0)}: il \`.card-body\` 16/16/8 e il \`.card-footer\` 8/16/16 fanno un solo stacco da 16 fra corpo e piede.`],
      ['Meta', `\`.card-date\` (${await q.style(0, ['top', 'meta', 'date'])}), \`#5D5E61\`, in una riga da 24 che detta il \`.card-wrap\`; il \`.tag.tag-dot\` segue a 16,5 (12 di margine più il glifo spazio).`],
      ['Titolo', `\`.card-title\`, stile ${await q.style(0, ['body', 'title'])}; ${q.gap(0, ['body'])} di margine sotto (\`--bs-card-title-spacer-y\`).`],
      ['Testo', `\`.card-text\`, stile ${await q.style(0, ['body', 'abstract'])}, senza interlettera: il \`p\` della card non porta classi \`.fs-*\`.`],
      ['CTA', `${await q.main(0, ['bottom', 'cta-wrap', '.atom-button'])}, alto ${q.h(0, ['bottom', 'cta-wrap', '.atom-button'])}. Quando le card si pareggiano resta in fondo.`],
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
      ['Etichetta', `\`.form-label\`, stile ${await q.style(0, ['label'])}, \`#5D5E61\`; ${q.gap(0, [])} sopra il campo.`],
      ['Campo', `\`textarea.form-control\`: bordo intero e raggio ${q.radius(1, ['wrap', 'text-area'])} (l’input ha solo il bordo sotto e raggio 0). ${q.stroke(0, ['wrap', 'text-area'])} px a riposo, ${q.stroke(1, ['wrap', 'text-area'])} px a fuoco (\`#0047BB\`), in errore e da valido; da disabilitata 2 px tratteggiato \`#C6C6C9\`.`],
      ['Valore e segnaposto', `Stile ${await q.style(0, ['wrap', 'text-area', 'value'])}; l’esempio ha tre righe, campo alto ${q.h(0, ['wrap', 'text-area'])}.`],
      ['Testo di supporto', `\`.form-text\`, stile ${await q.style(0, ['supporting-text'])}, corsivo, \`#5D5E61\`; ${q.gap(0, [], 1)} sotto il campo. Negli stati diventa il messaggio di errore o di conferma.`],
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
      ['Legenda', `Il titolo del gruppo, stile ${await q.style(0, ['Legend'])}; ${q.gap(0, [])} sopra le voci.`],
      ['Controllo', `\`.form-check-input\` ${await q.find(0, '.atom-selection-element')}. Radio: cerchio bianco con un pallino da 12 \`#0047BB\` quando è scelto. Checkbox: raggio 4,5 (0,25 em), e scelta si riempie di \`#0047BB\`. Da disabilitato è un’opacità 0,5 su controllo ed etichetta.`],
      ['Etichetta', `\`.form-check-label\`, stile ${await q.styleText(0, 'Label')}, a 26 dal bordo del gruppo.`],
      ['Gruppo', `Voci a ${q.gap(0, ['wrap'])} in verticale; in orizzontale (variante orientation) a 20,5: \`.form-check-inline\` ha \`margin-right: 1rem\` più il glifo spazio fra due \`inline-block\`.`],
    ],
  },
};
const CASO = 'card'; // 'button' | 'input' | 'card' | 'textarea' | 'selection'
const C = CASI[CASO];
const M = 56; // margine attorno all'istanza, dove stanno i richiami

const page = await figma.getNodeByIdAsync('16272:4213');
await figma.setCurrentPageAsync(page);
const sheet = await figma.getNodeByIdAsync(C.sheet);
// modello: la sezione Anatomia della 07 (per id della scheda, non del nodo: la 07 stessa si rigenera con questo script)
const tpl = (await figma.getNodeByIdAsync(TEMPLATE_SHEET)).children.find(c => c.name === 'Anatomia');
const fonts = new Map();
for (const t of tpl.findAll(n => n.type === 'TEXT')) for (const f of t.getRangeAllFontNames(0, t.characters.length)) fonts.set(f.family + '|' + f.style, f);
for (const f of fonts.values()) await figma.loadFontAsync(f);
// il tratteggio si prende da una linea di richiamo, mai con un findOne per tipo: nella riga c'è la freccia del bottone
const outsideInstance = n => { for (let x = n.parent; x; x = x.parent) if (x.type === 'INSTANCE') return false; return true; };
const lineProto = tpl.findOne(n => (n.type === 'LINE' || n.type === 'VECTOR') && outsideInstance(n) && n.dashPattern && n.dashPattern.length && n.strokes.length);
const stroke = { strokes: lineProto.strokes, weight: lineProto.strokeWeight, dash: lineProto.dashPattern, cap: lineProto.strokeCap };
const row0 = tpl.findOne(n => n.name === 'anatomy-row');
const markerProto = row0.findOne(n => n.type === 'FRAME' && n.children.length === 1 && n.children[0].type === 'TEXT' && /^\d+$/.test(n.children[0].characters)).clone();
page.appendChild(markerProto); // fuori dalla sezione, che si rifà

const sec = tpl.clone(); // clonato prima di togliere la vecchia: sulla 07 il modello è la sezione stessa
for (const c of sheet.children.filter(c => c.name === 'Anatomia')) c.remove();
const afterIdx = sheet.children.findIndex(c => c.name === C.after);
sheet.insertChild(afterIdx + 1, sec);
if (sheet.layoutMode !== 'NONE') sec.layoutSizingHorizontal = 'FILL';
sec.findOne(n => n.type === 'TEXT' && n.parent.name === 'section-header').characters = C.header;
const plate = sec.findOne(n => n.name === 'specimen-plate');
plate.findOne(n => n.name === 'plate-header').children[1].characters = C.caption;
const row = plate.findOne(n => n.name === 'anatomy-row');
for (const c of [...row.children]) c.remove();
row.itemSpacing = 64;

const pathFind = (root, path) => { let cur = root; for (const seg of path) { cur = cur.findOne(n => n.name === seg); if (!cur) return null; } return cur; };
const insts = [];
for (const sp of C.specimens) {
  const main = await figma.getNodeByIdAsync(sp.main);
  const inst = main.createInstance();
  if (sp.props) {
    const defs = (main.parent.type === 'COMPONENT_SET' ? main.parent : main).componentPropertyDefinitions;
    const set = {};
    for (const [k, v] of Object.entries(sp.props)) set[Object.keys(defs).find(d => d.split('#')[0] === k)] = v;
    inst.setProperties(set);
  }
  if (sp.width) inst.resize(sp.width, inst.height);
  const box = figma.createFrame(); box.name = 'specimen'; box.fills = []; box.clipsContent = false;
  row.appendChild(box);
  box.appendChild(inst); inst.x = M; inst.y = M;
  box.resize(inst.width + 2 * M, inst.height + 2 * M);
  insts.push(inst);
  const bb = box.absoluteBoundingBox;
  for (const p of sp.parts) {
    const t = p.pick ? p.pick(inst) : p.image ? inst.findOne(n => 'fills' in n && Array.isArray(n.fills) && n.fills.some(f => f.type === 'IMAGE')) :
      p.find ? inst.findOne(n => n.name === p.find && n.visible) :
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
const r2 = v => Math.round(v * 100) / 100;
const styleName = async n => { const s = n && typeof n.textStyleId === 'string' && n.textStyleId ? await figma.getStyleByIdAsync(n.textStyleId) : null; return s ? s.name + ' (' + s.fontSize + '/' + s.fontName.style + ')' : '—'; };
const firstText = n => n.type === 'TEXT' ? n : n.findOne(x => x.type === 'TEXT' && x.visible);
const q = {};
q.radius = (i, p = []) => { const n = pathFind(insts[i], p); return n.topLeftRadius === n.bottomRightRadius ? n.topLeftRadius : [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join(' '); };
q.pad = (i) => { const n = insts[i]; const top = n.children[0]; return `${top.y} sopra e ${n.width - top.x - top.width} ai lati`; };
q.padX = (i) => insts[i].paddingLeft;
q.h = (i, p) => r2(pathFind(insts[i], p).height);
q.iconW = i => r2(insts[i].children.find(c => c.type === 'INSTANCE' && c.visible).width);
q.stroke = (i, p) => { const n = pathFind(insts[i], p); return n.strokeTopWeight != null ? n.strokeTopWeight : n.strokeWeight; };
q.strokeB = (i, p) => pathFind(insts[i], p).strokeBottomWeight;
q.gap = (i, p, k = 0) => { const n = pathFind(insts[i], p); const kids = n.children.filter(c => c.visible); const a = kids[k], b = kids[k + 1]; if (!b) return n.itemSpacing; return r2(n.layoutMode === 'HORIZONTAL' ? b.x - a.x - a.width : b.y - a.y - a.height); };
q.style = async (i, p, name) => styleName(name ? pathFind(insts[i], p).findOne(n => n.name === name && n.visible) : firstText(pathFind(insts[i], p)));
q.styleText = async (i, k) => styleName(insts[i].findOne(n => n.type === 'TEXT' && n.name.startsWith(k)));
q.effect = async i => insts[i].effectStyleId ? (await figma.getStyleByIdAsync(insts[i].effectStyleId)).name : '';
q.main = async (i, p) => { const m = await pathFind(insts[i], p).getMainComponentAsync(); return '`.atom-button` ' + m.name.replace(/, /g, ' · '); };
q.find = async (i, name) => { const se = insts[i].findOne(n => n.name === name); return se ? Math.round(se.width) + '×' + Math.round(se.height) : '—'; };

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
