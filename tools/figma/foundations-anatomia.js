// Sezione «Anatomia» di una guida di componente, come quella di guide · button (ex 07 · Bottone; CODA 4.404, 27/09).
// Da incollare in use_figma cambiando solo CASO. Ripetibile: la sezione si riconosce dal nome e si rifà.
//
// Clona l'Anatomia della 07 (intestazione, piastra «Specimen», richiami, legenda delle parti), mette nella piastra
// istanze vere dei componenti e posa i richiami numerati accanto alle parti, trovate per percorso di nomi dentro
// l'istanza. Le legende dicono il ruolo della parte, la classe del kit e la proprietà che la governa, non i valori che
// l'inspect già dà (decisione dell'utente, 28/09): sono gli stessi testi di tools/figma/guide/contenuti.mjs.
// Dal 28/09 le schede non stanno più sulla Foundations ma nelle page dei componenti: la page si ricava dalla scheda.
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
    legend: async () => [
      ["Contenitore", "`.btn`, alto per dichiarazione (non per padding) nelle due taglie. Senza etichetta (`icon-only`) è il tondo `.btn-cta`."],
      ["Icona iniziale", "Icona del set della library, scelta con `icon-type` e accesa con `has-leading-icon`. Prende il colore dell'etichetta."],
      ["Etichetta", "Una riga: il `.btn` ha l'altezza dichiarata, e un'etichetta troppo lunga esce dal bordo invece di andare a capo."],
      ["Icona finale", "La stessa icona dopo l'etichetta (`has-trailing-icon`). Il lato non dipende dall'etichetta: «Approfondisci» nel kit ha l'icona finale 19 volte e quella iniziale 5."],
      ["Bordo", "Solo `secondary` ha il bordo, compreso nella misura del bottone. `primary` e `primary-accent` sono pieni."],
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
    legend: async () => [
      ["Etichetta", "`.form-label`, sempre sopra il campo. Negli stati prende l'icona di stato a sinistra."],
      ["Prefisso", "`.input-group-text` prima del valore (`prefix/suffix=prefix`)."],
      ["Valore e segnaposto", "Una riga sola: un `input` non va a capo, il testo lungo lo taglia il campo."],
      ["Testo di supporto", "`.form-text`, facoltativo (`has-supporting-text`). Negli stati diventa il messaggio di errore, di avviso o di conferma."],
      ["Campo", "`.form-control` con il solo bordo inferiore. Fuoco e disabilitato cambiano lo spessore del bordo; errore e conferma solo il colore."],
      ["Suffisso", "Come il prefisso, dopo il valore; prop `prefix/suffix=suffix`."],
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
    legend: async () => [
      ["Contenitore", "`.card`: fondo, ombra e raggio li porta il componente; `elevation=none` toglie l'ombra. Senza piè di pagina il corpo ha lo stesso respiro sui quattro lati."],
      ["Meta", "La data (`.card-date`) e il tag con il pallino, sulla stessa riga; si spengono insieme con `has-meta`."],
      ["Titolo", "`.card-title`. Nella card reattiva il titolo può essere la CTA stessa (`CTA-position=title`): allora va a capo come un link."],
      ["Testo", "`.card-text`, l'abstract, facoltativo (`has-abstract`). Il kit non lo tronca: va a capo quante righe servono."],
      ["CTA", "Uno o due link nel `.card-footer` (`has-1st-CTA`, `has-2nd-CTA`), in colonna o in riga (`cta-direction`). Quando le card si pareggiano resta in fondo."],
      ["Immagine", "`.picture-wrap` in testa alla card reattiva; il rapporto è l'asse `img-ratio`."],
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
    legend: async () => [
      ["Etichetta", "`.form-label`, sopra il campo, come nel campo input."],
      ["Campo", "`textarea.form-control`: a differenza dell'input ha il bordo sui quattro lati e gli angoli arrotondati. Stati e colori sono quelli dell'input."],
      ["Valore e segnaposto", "Il testo va a capo e il campo cresce con le righe; l'esempio del kit ne ha tre."],
      ["Testo di supporto", "`.form-text`, facoltativo (`has-supporting-text`). Negli stati diventa il messaggio di errore, di avviso o di conferma."],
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
    legend: async () => [
      ["Legenda", "Il titolo del gruppo: `legend.form-label` in un `fieldset`."],
      ["Controllo", "`.form-check-input`. La radio scelta è un cerchio bianco con il pallino colorato; la checkbox scelta si riempie. Il blu è quello dei controlli di selezione, non quello dei bottoni. Da disabilitati controllo ed etichetta sbiadiscono insieme."],
      ["Etichetta", "`.form-check-label`, a destra del controllo: è la proprietà `value` della voce."],
      ["Gruppo", "Le voci in colonna, o in riga con `form-check-inline` (asse `orientation`)."],
    ],
  },
};
const CASO = 'card'; // 'button' | 'input' | 'card' | 'textarea' | 'selection'
const C = CASI[CASO];
const M = 56; // margine attorno all'istanza, dove stanno i richiami

const sheet = await figma.getNodeByIdAsync(C.sheet);
let page = sheet; while (page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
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

const legend = await C.legend();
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
