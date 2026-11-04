// Porta le guide di famiglia (`guide · <famiglia>`) nelle Spec native di Figma (SPEC_BLOCK, Markdown GFM).
// Non si lancia così com'è: `node tools/figma/spec/componi.mjs <modo> <section-id>[,…]` sostituisce MODO e SECTIONS
// e stampa lo script da passare a use_figma.
//
// Prima: `whoami` del connettore e conferma che il piano del file abbia `specs_enabled: true` (skill figma-spec).
//
// Il Markdown si ricava dal frame della guida com'è ADESSO sul file (non da contenuti.mjs), perché le cinque ex schede
// della Foundations (button, cards, fields, textarea, selection) hanno testi scritti solo in Figma. Si riconoscono i
// pezzi `.doc/*` per main: header → H1 + lead, heading → H2 + lead, text → paragrafo con titolo in grassetto,
// table → tabella GFM, do/don't → elenco con ✅/⛔ (con l'immagine dell'esempio, se lo slot ne ha uno), callout → citazione.
// Ciò che non è un pezzo `.doc/*` si trascrive come testo semplice e si elenca in `sconosciuti`: va guardato.
//
// MODO 'anteprima': non scrive niente, restituisce il Markdown (troncato a 4 kB per guida) e gli sconosciuti.
// MODO 'scrivi': crea una Spec per guida sopra la section (200 di stacco), di nome
//   `spec · <famiglia>`. Ripetibile: se la Spec con quel titolo esiste già NON la riscrive (potrebbe avere commenti o
//   ritocchi a mano) e la segnala. La guida vecchia resta dov'è: si toglie in un secondo giro, dopo il controllo.

const MODO = /*MODO*/'anteprima';
const SECTIONS = /*SECTIONS*/[];

const DOC = { header: '18611:1340', heading: '18611:1347', text: '18611:1351', doCard: '18611:1394', dontCard: '18611:1411', callout: '18611:1425' };
const KIND = Object.fromEntries(Object.entries(DOC).map(([k, v]) => [v, k]));

function props(inst) {
  const o = {};
  for (const [k, v] of Object.entries(inst.componentProperties)) o[k.split('#')[0]] = v.value;
  return o;
}
async function kindOf(n) {
  if (n.type !== 'INSTANCE') return null;
  const m = await n.getMainComponentAsync();
  if (!m) return null;
  return KIND[m.id] || (m.parent && KIND[m.parent.id]) || null;
}
// il Markdown non deve rompere la tabella né aprire elenchi per sbaglio
const cell = s => String(s).replace(/\|/g, '\\|').replace(/\n+/g, '<br>');
const LS = String.fromCharCode(8232); // U+2028 scritto per codice: il trasporto di use_figma lo trasforma in un a capo
const para = s => String(s).split(LS).join('  \n');
// le righe che cominciano con «— » nei blocchi di testo sono un elenco
function prosa(s) {
  const righe = para(s).split('\n');
  return righe.map(r => r.startsWith('— ') ? '- ' + r.slice(2) : r).join('\n');
}

async function immagine(slot, intero = false) {
  const vis = intero ? [slot] : slot.children.filter(c => c.visible);
  if (!slot.visible || !vis.length) return '';
  if (MODO === 'anteprima') return `![esempio](PNG di ${slot.id}, ${Math.round(slot.width)}×${Math.round(slot.height)})`;
  const bytes = await slot.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 1 } });
  return `![esempio](data:image/png;base64,${figma.base64Encode(bytes)})`;
}

// Le ex schede della Foundations sono testo crudo: la struttura la dicono gli stili `.documentation/*`.
const STILE = {
  '.documentation/.frame-title': 'h1', '.documentation/.section-heading': 'h2', '.documentation/.subheading': 'h3',
  '.documentation/.table-strong': 'strong', '.documentation/.icon-glyph': 'callout', '.documentation/.do-label': 'dodont',
};
const SALTA = new Set(['_S', 'd0']); // la riga di stato e il filetto in testa alle schede
async function stileDi(t) {
  if (typeof t.textStyleId !== 'string' || !t.textStyleId) return '';
  const x = await figma.getStyleByIdAsync(t.textStyleId);
  return x ? x.name : '';
}
// un riquadro d'esempio: contiene istanze che non sono pezzi .doc e nessun titolo di capitolo
async function esempio(node) {
  if (!('findAllWithCriteria' in node)) return false;
  const ist = node.findAllWithCriteria({ types: ['INSTANCE'] }).filter(i => i.visible);
  let estranee = 0;
  for (const i of ist) if (!(await kindOf(i))) { estranee++; break; }
  if (!estranee) return false;
  for (const t of node.findAllWithCriteria({ types: ['TEXT'] })) {
    const r = STILE[await stileDi(t)];
    if (r === 'h2' || r === 'h3' || r === 'dodont') return false;
  }
  return true;
}

async function walk(node, out, ign, st) {
  if (!node.visible || SALTA.has(node.name)) return;
  const k = await kindOf(node);
  if (k === 'header') {
    const p = props(node);
    out.push(`# ${p.title}`, '', para(p.lead || ''), '');
    return;
  }
  if (k === 'heading') {
    const p = props(node);
    out.push(`## ${p.title}`, '');
    if (p['has-lead'] !== false && p.lead) out.push(para(p.lead), '');
    return;
  }
  if (k === 'text') {
    const p = props(node);
    out.push(`**${p.title}**`, '', prosa(p.body || ''), '');
    return;
  }
  if (k === 'callout') { out.push('> ' + para(props(node).text || '').replace(/\n/g, '\n> '), ''); return; }
  if (k === 'doCard' || k === 'dontCard') {
    const p = props(node);
    const slot = node.findOne(n => n.type === 'SLOT');
    const img = slot ? await immagine(slot) : '';
    out.push(`- ${k === 'doCard' ? '✅ **Da fare**' : '⛔ **Da evitare**'} — ${para(p.caption || '')}`);
    if (img) out.push('', '  ' + img);
    out.push('');
    return;
  }
  if (node.type === 'FRAME' && node.name === 'table') {
    const rows = [];
    for (const r of node.children.filter(c => c.visible)) {
      rows.push(r.children.filter(c => c.type === 'TEXT' && c.visible).map(t => cell(t.characters)));
    }
    if (rows.length) {
      const n = Math.max(...rows.map(r => r.length));
      out.push('| ' + rows[0].map(c => `**${c}**`).join(' | ') + ' |', '|' + ' --- |'.repeat(n));
      for (const r of rows.slice(1)) out.push('| ' + r.join(' | ') + ' |');
      out.push('');
    }
    return;
  }
  if (node.type === 'TEXT') {
    const testo = node.characters.trim();
    if (!testo) return;
    const ruolo = STILE[await stileDi(node)];
    if (ruolo === 'h1') { st.h1 = testo; return; }
    if (ruolo === 'h2') { out.push(`## ${testo}`, ''); return; }
    if (ruolo === 'h3') { out.push(`### ${testo}`, ''); return; }
    if (ruolo === 'callout') { st.prossimo = 'callout'; return; }
    if (ruolo === 'dodont') { st.prossimo = testo.includes('DON') ? 'dont' : 'do'; return; }
    if (ruolo === 'strong') { out.push(`**${testo}**`, ''); return; }
    if (st.prossimo === 'callout') out.push('> ' + prosa(testo).replace(/\n/g, '\n> '), '');
    else if (st.prossimo === 'do') out.push('- ✅ **Da fare** — ' + para(testo), '');
    else if (st.prossimo === 'dont') out.push('- ⛔ **Da evitare** — ' + para(testo), '');
    else out.push(prosa(testo), '');
    st.prossimo = null;
    return;
  }
  if (node.type !== 'INSTANCE' && await esempio(node)) { out.push(await immagine(node, true), ''); return; }
  if (node.type === 'INSTANCE') { ign.push({ id: node.id, nome: node.name, tipo: 'istanza non .doc' }); return; }
  if ('children' in node) for (const c of node.children) await walk(c, out, ign, st);
}

const esito = [];
for (const sid of SECTIONS) {
  let sec = await figma.getNodeByIdAsync(sid);
  if (sec && sec.type !== 'SECTION' && sec.name && sec.name.startsWith('guide · ')) sec = sec.parent; // scheda esistente: si risale
  if (!sec || sec.type !== 'SECTION') { esito.push({ section: sid, errore: 'non è una SECTION' }); continue; }
  let page = sec; while (page && page.type !== 'PAGE') page = page.parent;
  const guides = sec.children.filter(c => c.name.startsWith('guide · '));
  let dx = 0;
  for (const g of guides) {
    const out = [], ign = [], st = {};
    for (const c of g.children) await walk(c, out, ign, st);
    // l'H1 deve stare in testa (stile della skill): il titolo della scheda, o il nome della guida
    if (!out[0] || !out[0].startsWith('# ')) out.unshift('# ' + (st.h1 || g.name.replace('guide · ', '')), '');
    const md = out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
    const title = 'spec · ' + g.name.replace('guide · ', '');
    const r = { section: sec.name, guida: g.id, titolo: title, caratteri: md.length, nSconosciuti: ign.length, sconosciuti: ign.slice(0, 15) };
    if (MODO === 'anteprima') { r.markdown = md.length > 4000 ? md.slice(0, 4000) + '\n…[troncato]' : md; esito.push(r); continue; }
    // scrivi
    if (page.id !== figma.currentPage.id) await figma.setCurrentPageAsync(page);
    const gia = figma.currentPage.findAllWithCriteria({ types: ['SPEC_BLOCK'] }).filter(n => n.name === title);
    if (gia.length) { r.stato = 'esiste già, non riscritta'; r.spec = gia.map(n => n.id); esito.push(r); continue; }
    const { specNodeId } = await figma.spec.createOnCanvasAsync({ title, content: md });
    const spec = await figma.getNodeByIdAsync(specNodeId);
    if (!spec) throw new Error('Spec non risolta: ' + title);
    // sopra la section, allineata a sinistra: le section di una page stanno in fila a 400 l'una dall'altra, quindi
    // a sinistra la Spec cadrebbe dentro la section precedente
    spec.x = sec.x + dx; spec.y = sec.y - spec.height - 200; dx += spec.width + 160;
    const back = await figma.spec.getContent({ specNodeId });
    // la rilettura perde qualche carattere di formattazione (2843 → 2835 su headings): si confronta l'inizio, non la lunghezza
    r.spec = specNodeId; r.riletti = back.markdown.length;
    r.stato = back.markdown.startsWith(md.slice(0, 40)) ? 'creata' : 'creata, contenuto da ricontrollare';
    esito.push(r);
  }
}
return esito;
