// Guide di famiglia → Spec (solo testo) + esempi grafici sulla tela (decisione dell'utente, 04/11).
// Non si lancia così com'è: `node tools/figma/spec/ibrido.mjs <page>` sostituisce PAGE, SECTIONS e RIFLUSSO.
//
// Per ogni guida `guide · <famiglia>` della section:
//  - la Spec `spec · <famiglia>` (già creata da guide-in-spec.js) si RISCRIVE solo testo: niente immagini; dove c'era
//    un capitolo con istanze vere, la sua prosa entra nella Spec e sotto c'è il link al capitolo sulla tela;
//  - se la guida ha capitoli d'esempio (le ex schede della Foundations) diventa `examples · <famiglia>`: restano il
//    titolo e quei capitoli, si tolgono i capitoli di solo testo (larghezze, fondo e istanze restano intatti);
//  - se non ne ha (le 17 guide nuove: card do/don't con lo slot spento) la guida si toglie.
// Poi, dove una section ha perso la colonna delle guide, i componenti tornano a sinistra e la section si stringe; con
// RIFLUSSO le section della page tornano in fila a 400, e le Spec sopra ognuna si spostano con lei.
// Ripetibile: una guida già convertita non c'è più (o si chiama `examples · …`), quindi un secondo giro non fa niente.
// Una Spec con commenti ([comment:…]) NON si riscrive: si segnala.

const PAGE = /*PAGE*/null;
const SECTIONS = /*SECTIONS*/[];
const RIFLUSSO = /*RIFLUSSO*/false;
const FILE = 'QWgXy1MfSjIrA8SHMT6Snk';

const DOC = { header: '18611:1340', heading: '18611:1347', text: '18611:1351', doCard: '18611:1394', dontCard: '18611:1411', callout: '18611:1425' };
const KIND = Object.fromEntries(Object.entries(DOC).map(([k, v]) => [v, k]));
const LS = String.fromCharCode(8232); // U+2028 per codice: scritto letterale il trasporto di use_figma lo spezza
const url = id => `https://www.figma.com/design/${FILE}/?node-id=${id.replace(':', '-')}`;

function props(inst) { const o = {}; for (const [k, v] of Object.entries(inst.componentProperties)) o[k.split('#')[0]] = v.value; return o; }
async function kindOf(n) {
  if (n.type !== 'INSTANCE') return null;
  const m = await n.getMainComponentAsync();
  if (!m) return null;
  return KIND[m.id] || (m.parent && KIND[m.parent.id]) || null;
}
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\n+/g, '<br>');
const para = s => String(s).split(LS).join('  \n');
function prosa(s) { return para(s).split('\n').map(r => r.startsWith('— ') ? '- ' + r.slice(2) : r).join('\n'); }
async function stileDi(t) {
  if (typeof t.textStyleId !== 'string' || !t.textStyleId) return '';
  const x = await figma.getStyleByIdAsync(t.textStyleId);
  return x ? x.name : '';
}
// ruolo dei testi crudi delle ex schede, dallo stile .documentation/*
const RUOLO = {
  '.documentation/.frame-title': 'h1', '.documentation/.text-34-medium': 'h1',
  '.documentation/.section-heading': 'h2', '.documentation/.card-title': 'h2',
  '.documentation/.subheading': 'h3', '.documentation/.table-strong': 'strong', '.documentation/.props-label': 'strong',
  '.documentation/.icon-glyph': 'callout', '.documentation/.do-label': 'dodont', '.documentation/.section-label auto': 'dodont',
  '.documentation/.color-tag auto': 'chip',
};
// etichette delle tavole d'esempio: restano sulla tela, non entrano nella Spec
const ESCLUSO = s => s.includes('wireframe-note') || s.includes('swatch-label');
const SALTA = new Set(['_S', 'd0']);

async function estranee(node) {
  if (!('children' in node)) return 0;
  for (const i of node.findAllWithCriteria({ types: ['INSTANCE'] })) if (i.visible && !(await kindOf(i))) return 1;
  return 0;
}

async function testo(node, out, st) {
  const t = node.characters.trim(); if (!t) return;
  const s = await stileDi(node);
  if (ESCLUSO(s)) return;
  const r = RUOLO[s];
  if (r !== 'chip') st.chip = false;
  if (r === 'h1') { st.h1 = t; return; }
  if (r === 'h2') { out.push(`## ${t}`, ''); return; }
  if (r === 'h3') { out.push(`### ${t}`, ''); return; }
  if (r === 'callout') { st.prossimo = 'callout'; return; }
  if (r === 'dodont') { st.prossimo = t.includes('DON') ? 'dont' : 'do'; return; }
  if (r === 'strong') { out.push(`**${t}**`, ''); return; }
  if (r === 'chip') {
    if (st.chip && out.length > 1) { out[out.length - 2] += ' `' + t + '`'; } else { out.push('`' + t + '`', ''); st.chip = true; }
    return;
  }
  if (st.prossimo === 'callout') out.push('> ' + prosa(t).replace(/\n/g, '\n> '), '');
  else if (st.prossimo === 'do') out.push('- ✅ **Da fare** — ' + para(t), '');
  else if (st.prossimo === 'dont') out.push('- ⛔ **Da evitare** — ' + para(t), '');
  else out.push(prosa(t), '');
  st.prossimo = null;
}

async function walk(node, out, st) {
  if (!node.visible || SALTA.has(node.name)) return;
  const k = await kindOf(node);
  if (k) st.chip = false;
  if (k === 'header') { const p = props(node); out.push(`# ${p.title}`, '', para(p.lead || ''), ''); return; }
  if (k === 'heading') { const p = props(node); out.push(`## ${p.title}`, ''); if (p['has-lead'] !== false && p.lead) out.push(para(p.lead), ''); return; }
  if (k === 'text') { const p = props(node); out.push(`**${p.title}**`, '', prosa(p.body || ''), ''); return; }
  if (k === 'callout') { out.push('> ' + para(props(node).text || '').replace(/\n/g, '\n> '), ''); return; }
  if (k === 'doCard' || k === 'dontCard') {
    const p = props(node);
    const slot = node.findOne(n => n.type === 'SLOT');
    if (slot && slot.visible && slot.children.some(c => c.visible)) st.slotPieni.push(node.id);
    out.push(`- ${k === 'doCard' ? '✅ **Da fare**' : '⛔ **Da evitare**'} — ${para(p.caption || '')}`, '');
    return;
  }
  if (node.type === 'INSTANCE') return; // istanza vera dentro un capitolo d'esempio: resta sulla tela
  if (node.type === 'FRAME' && node.name === 'table') {
    const rows = [];
    for (const r of node.children.filter(c => c.visible)) rows.push(r.children.filter(c => c.type === 'TEXT' && c.visible).map(t => cell(t.characters)));
    if (rows.length) {
      const n = Math.max(...rows.map(r => r.length));
      out.push('| ' + rows[0].map(c => `**${c}**`).join(' | ') + ' |', '|' + ' --- |'.repeat(n));
      for (const r of rows.slice(1)) out.push('| ' + r.join(' | ') + ' |');
      out.push('');
    }
    return;
  }
  if (node.type === 'TEXT') { await testo(node, out, st); return; }
  if ('children' in node) for (const c of node.children) await walk(c, out, st);
}

// --------------------------------------------------------------------------------------------------- esecuzione
const page = await figma.getNodeByIdAsync(PAGE);
const ids = [];
await figma.setCurrentPageAsync(page);
const specs = page.findAllWithCriteria({ types: ['SPEC_BLOCK'] });
// compagne di ogni section (le Spec che le stanno sopra), prese PRIMA di spostare qualcosa
const tutte = page.children.filter(c => c.type === 'SECTION');
const compagne = {};
for (const s of tutte) compagne[s.id] = specs.filter(p => p.parent.id === page.id && p.x >= s.x && p.x < s.x + s.width && p.y < s.y).map(p => p.id);

const esito = [];
const daStringere = [];
for (const sid of SECTIONS) {
  let sec = await figma.getNodeByIdAsync(sid);
  if (sec && sec.type !== 'SECTION' && sec.parent && sec.parent.type === 'SECTION') sec = sec.parent; // id di una scheda: si risale
  if (!sec || sec.type !== 'SECTION') { esito.push({ section: sid, errore: 'non è una SECTION' }); continue; }
  const guides = sec.children.filter(c => c.name.startsWith('guide · '));
  let tolte = 0;
  for (const g of guides) {
    const fam = g.name.replace('guide · ', '');
    const out = [], st = { slotPieni: [] }, esempi = [];
    for (const c of g.children) {
      if (!c.visible || SALTA.has(c.name)) continue;
      if (c.type !== 'INSTANCE' && await estranee(c)) {
        await walk(c, out, st);
        out.push(`[Esempi sulla tela: ${c.name} →](${url(c.id)})`, '');
        esempi.push(c.id);
      } else await walk(c, out, st);
    }
    if (!out[0] || !out[0].startsWith('# ')) out.unshift('# ' + (st.h1 || fam.charAt(0).toUpperCase() + fam.slice(1)), '');
    const md = out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
    const r = { section: sec.name, guida: fam, caratteri: md.length, esempi: esempi.length };
    if (st.slotPieni.length) { r.errore = 'card do/don\'t con esempi nello slot: guida lasciata'; r.slot = st.slotPieni; esito.push(r); continue; }
    const spec = specs.find(p => p.name === 'spec · ' + fam);
    if (!spec) { r.errore = 'Spec non trovata'; esito.push(r); continue; }
    const prima = await figma.spec.getContent({ specNodeId: spec.id });
    if (prima.markdown.includes('[comment:')) { r.errore = 'la Spec ha commenti: non riscritta'; esito.push(r); continue; }
    await figma.spec.setContent({ specNodeId: spec.id, content: md });
    const dopo = await figma.spec.getContent({ specNodeId: spec.id });
    r.spec = spec.id; r.riletti = dopo.markdown.length; r.immagini = (dopo.markdown.match(/!\[/g) || []).length;
    r.ok = dopo.markdown.startsWith(md.slice(0, 40));
    if (!r.ok) { r.errore = 'rilettura diversa: guida lasciata'; esito.push(r); continue; }
    if (esempi.length) {
      // si tengono i capitoli d'esempio e il blocco del titolo (il primo figlio dopo la riga di stato e il filetto)
      const tieni = new Set(esempi);
      const primo = g.children.find(x => !SALTA.has(x.name));
      if (primo && primo.type !== 'INSTANCE') tieni.add(primo.id);
      for (const c of [...g.children]) if (!tieni.has(c.id)) c.remove();
      g.name = 'examples · ' + fam;
      r.esempiFrame = g.id; r.h = Math.round(g.height);
    } else { g.remove(); tolte++; }
    esito.push(r);
  }
  if (tolte && !sec.children.some(c => c.name.startsWith('guide · ') || c.name.startsWith('examples · '))) daStringere.push(sec);
}

// i componenti tornano a sinistra dove la colonna delle guide è vuota
for (const sec of daStringere) {
  if (!sec.children.length) continue;
  const minX = Math.min(...sec.children.map(c => c.x));
  if (minX > 160) for (const c of sec.children) c.x -= minX - 160;
  const right = Math.max(...sec.children.map(c => c.x + c.width));
  const bottom = Math.max(...sec.children.map(c => c.y + c.height));
  sec.resizeWithoutConstraints(Math.round(right + 160), Math.round(bottom + 160));
}
// le section in fila a 400, con le loro Spec
const fila = [];
if (RIFLUSSO) {
  const secs = page.children.filter(n => n.type === 'SECTION').sort((a, b) => a.x - b.x);
  let x = 0;
  for (const s of secs) {
    const dx = x - s.x;
    if (dx) { s.x = x; for (const id of compagne[s.id] || []) { const p = await figma.getNodeByIdAsync(id); p.x += dx; } }
    fila.push({ s: s.name, x: s.x, w: Math.round(s.width) });
    x += s.width + 400;
  }
}
// controllo: nessuna sovrapposizione fra i figli della page
const kids = page.children;
const sov = [];
for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
  const a = kids[i], b = kids[j];
  if (a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y) sov.push([a.name, b.name]);
}
return { esito, stretti: daStringere.map(s => s.name), fila, sovrapposti: sov };
