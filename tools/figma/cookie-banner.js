// Il banner dei cookie di posteitaliane.it, come utility della page «Extra» e spento nel prototipo del menu (in use_figma).
// Nato il 26/09 su richiesta dell'utente.
//
// NON è del kit (il kit ha solo il link «Preferenze Cookie» nel footer): è TrustArc (`#truste-consent-track`), un
// servizio esterno che la produzione carica sopra le pagine con i propri stili. Per questo sta fra le utility, accanto
// alle barre del browser, ed è riprodotto com'è in produzione, non con gli atomi della library. Misure (DOM, 26/09,
// sonda in scratchpad `cookie.mjs`):
//   contenitore bianco, padding 24/25, a filo del fondo con 2 di margine; velo #000 al 30 % su tutta la finestra;
//   titolo Inter 18/700/27 #222427; testo 15/400/22,5 #1A1C1E, link #0047BB sottolineati;
//   bottoni a pillola #0047BB, testo bianco 14/700/21 con interlettera 0,5, padding 10/15, raggio 25, alti 41;
//   ✕ di TrustArc 15×15 #515151 a 5 dal bordo destro e 19,69 dall'alto.
//   Sotto 480 (TrustArc, non Bootstrap) i bottoni vanno in colonna, larghi il contenuto − 30 e centrati, 20 sopra;
//   da 480 in fila con gap 10, 25 sopra (20 fra 480 e 740: fra le tele del progetto non capita).
// Ripetibile: se il set c'è lo riusa; nel prototipo aggiunge `cookie-consent` solo dove manca.
const SVG = '__SVG__';
const EXTRA_UTILITY = '17922:95115';
const PROTO = ['16251:122262', '16251:122263'];
const TITOLO = 'Poste Italiane dà valore alla tua privacy';
const TESTO = 'Questo sito web utilizza cookie tecnici, anche di terze parti (per consentire la corretta e fluida funzionalità del sito web) e, previa la tua accettazione selezionando "Accetto", quelli di profilazione (per inviare messaggi pubblicitari in linea con le preferenze da te manifestate nell’ambito della navigazione web e/o analizzare il tuo comportamento sul sito). Chiudendo il presente banner o selezionando "Non accetto", procederai con la navigazione con l’uso dei soli cookie tecnici. Per maggiori informazioni consulta la nostra cookie policy.';
const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const solido = h => [{ type: 'SOLID', color: hex(h) }];
const REG = { family: 'Inter', style: 'Regular' }, BOLD = { family: 'Inter', style: 'Bold' };
await figma.loadFontAsync(REG); await figma.loadFontAsync(BOLD);
figma.skipInvisibleInstanceChildren = false;

function testo(chars, font, size, lh, colore) {
  const t = figma.createText(); t.fontName = font; t.fontSize = size; t.lineHeight = { unit: 'PIXELS', value: lh };
  t.characters = chars; t.fills = solido(colore); return t;
}
function bottone(label) {
  const b = figma.createFrame(); b.name = 'button.truste-button'; b.layoutMode = 'HORIZONTAL';
  b.primaryAxisAlignItems = 'CENTER'; b.counterAxisAlignItems = 'CENTER';
  b.paddingTop = 10; b.paddingBottom = 10; b.paddingLeft = 15; b.paddingRight = 15; b.cornerRadius = 25; b.fills = solido('#0047BB');
  b.minWidth = 80; b.layoutSizingHorizontal = 'HUG'; b.layoutSizingVertical = 'HUG';
  const t = testo(label, BOLD, 14, 21, '#FFFFFF'); t.letterSpacing = { unit: 'PIXELS', value: 0.5 }; b.appendChild(t);
  return b;
}
function variante(layout, W) {
  const c = figma.createComponent(); c.name = 'layout=' + layout;
  c.layoutMode = 'VERTICAL'; c.resize(W, 100); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
  c.paddingTop = 24; c.paddingBottom = 24; c.paddingLeft = 25; c.paddingRight = 25; c.itemSpacing = 0; c.fills = solido('#FFFFFF');
  const tit = testo(TITOLO, BOLD, 18, 27, '#222427'); tit.name = 'p.truste-title'; c.appendChild(tit); tit.layoutSizingHorizontal = 'FILL'; tit.textAutoResize = 'HEIGHT';
  const p = testo(TESTO, REG, 15, 22.5, '#1A1C1E'); p.name = 'p'; c.appendChild(p); p.layoutSizingHorizontal = 'FILL'; p.textAutoResize = 'HEIGHT';
  const i = TESTO.lastIndexOf('cookie policy');
  p.setRangeFills(i, i + 13, solido('#0047BB')); p.setRangeTextDecoration(i, i + 13, 'UNDERLINE');
  p.setRangeHyperlink(i, i + 13, { type: 'URL', value: 'https://www.poste.it/cookie-policy.html' });
  const g = testo('Gestisci preferenze', REG, 15, 22.5, '#0047BB'); g.name = 'a#truste-show-consent'; g.textDecoration = 'UNDERLINE'; c.appendChild(g);
  const row = figma.createFrame(); row.name = '#truste-consent-buttons'; row.fills = [];
  row.layoutMode = layout === 'stacked' ? 'VERTICAL' : 'HORIZONTAL'; row.itemSpacing = 10;
  row.paddingTop = layout === 'stacked' ? 20 : 25;
  if (layout === 'stacked') { row.paddingLeft = 15; row.paddingRight = 15; row.counterAxisAlignItems = 'CENTER'; }
  c.appendChild(row); row.layoutSizingHorizontal = 'FILL'; row.layoutSizingVertical = 'HUG';
  for (const l of ['Accetto', 'Non accetto']) { const b = bottone(l); row.appendChild(b); if (layout === 'stacked') b.layoutSizingHorizontal = 'FILL'; }
  const x = figma.createNodeFromSvg(SVG); x.name = 'a.truste-close-icon'; c.appendChild(x);
  x.layoutPositioning = 'ABSOLUTE'; x.rescale(15 / 19); x.x = W - 20; x.y = 19.69; x.constraints = { horizontal: 'MAX', vertical: 'MIN' };
  x.findAll(n => n.type === 'VECTOR').forEach(v => { v.fills = solido('#515151'); });
  return c;
}

// i componenti nascono nella page corrente, e `combineAsVariants` li vuole nella page del set
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('17922:95114'));
const util = await figma.getNodeByIdAsync(EXTRA_UTILITY);
let sez = util.children.find(n => n.name === 'cookie-banner');
let set = sez && sez.children.find(n => n.type === 'COMPONENT_SET');
const log = [];
if (!set) {
  if (!sez) { sez = figma.createSection(); sez.name = 'cookie-banner'; util.appendChild(sez); sez.x = 56; sez.y = 675; }
  const a = variante('stacked', 375), b = variante('inline', 1280);
  set = figma.combineAsVariants([a, b], sez); set.name = 'utility-cookie-banner';
  set.layoutMode = 'VERTICAL'; set.itemSpacing = 80; set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 40;
  set.primaryAxisSizingMode = 'AUTO'; set.counterAxisSizingMode = 'AUTO'; set.x = 80; set.y = 80;
  set.description = 'Banner dei cookie di posteitaliane.it: TrustArc (#truste-consent-track), servizio esterno, non del kit. Riprodotto com\'è in produzione (misure del 26/09). stacked sotto 480, inline da 480. Si mette a filo del fondo della finestra con 2 di margine, sopra un velo #000 al 30 % che copre tutta la finestra, header compreso.';
  sez.resizeWithoutConstraints(set.width + 160, set.height + 160);
  util.resizeWithoutConstraints(Math.max(util.width, sez.x + sez.width + 56), sez.y + sez.height + 102);
  log.push('creato ' + set.name + ' ' + Math.round(set.width) + '×' + Math.round(set.height));
}
const V = Object.fromEntries(set.children.map(c => [c.name, c]));
log.push('altezze ' + set.children.map(c => c.name + ' ' + c.height).join(', '));

// prototipo: velo + banner, spenti
for (const id of PROTO) {
  const s = await figma.getNodeByIdAsync(id);
  for (const f of s.children.filter(n => n.type === 'FRAME')) {
    if (f.children.some(n => n.name === 'cookie-consent')) continue;
    const mob = f.width < 480, top = mob ? 78 : 0;   // sul telefono la finestra comincia sotto le barre di Safari
    const k = figma.createFrame(); k.name = 'cookie-consent'; k.fills = []; k.clipsContent = false;
    f.appendChild(k); k.layoutPositioning = 'ABSOLUTE'; k.resize(f.width, f.height - top); k.x = 0; k.y = top;
    k.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    const velo = figma.createRectangle(); velo.name = '#trustarc-banner-overlay'; k.appendChild(velo);
    velo.resize(k.width, k.height); velo.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 }, opacity: 0.3 }];
    velo.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    const i = V[mob ? 'layout=stacked' : 'layout=inline'].createInstance(); k.appendChild(i);
    i.resize(f.width, i.height); i.x = 0; i.y = k.height - 2 - i.height; i.constraints = { horizontal: 'STRETCH', vertical: 'MAX' };
    k.visible = false;
    log.push(f.name);
  }
}
return { log: log.filter(l => /creato|altezze/.test(l)), schermate: log.filter(l => !/creato|altezze/.test(l)).length };
