// Collaudo della page Foundations contro il file (solo lettura, non scrive niente).
// Da incollare in use_figma così com'è; restituisce un rapporto di testo. Nato il 24/09 (CODA 4.334-4.335):
// una vetrina che dichiara numeri invecchia, e il collaudo deve venire dal file, non dalla scheda stessa.
//
// Controlli:
//  1. tavola: schede sovrapposte, TEXT che escono dal genitore o dalla scheda;
//  2. nomi citati nei testi (`.atom-*`, `comp-*`, `mod-*`) che non esistono come componente o set;
//  3. istanze fantasma (main assente o staccata);
//  4. righe di specifica della 02 («Npx · Stile · lh …») contro lo stile del campione della stessa riga;
//  5. swatch (`sw`) senza binding, o con l'esadecimale scritto diverso dal valore risolto;
//  6. set di componenti mostrati con meno celle delle loro varianti (avviso: una scheda può scegliere).
// I consumatori di un token si contano UNICI (non per modo): qui non si ricontano, si rigenerano con lo script
// della 01 quando serve.
const FOUNDATIONS = '16272:4213';
const LIBRARY_PAGES = ['17941:16836', '17941:16838', '17941:16839', '13194:219962', '18459:201', '4490:7288', '4292:29517', '17922:95114'];
const out = []; const warn = (k, s) => out.push(k + ' · ' + s);
figma.skipInvisibleInstanceChildren = false;

// indice dei nomi di componente della library
const names = new Set();
for (const id of LIBRARY_PAGES) {
  const pg = await figma.getNodeByIdAsync(id); await figma.setCurrentPageAsync(pg);
  for (const n of pg.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
    if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue;
    names.add(n.name);
  }
}

// e dei prefissi di variabile: le pillole dei consumatori della 01 citano token (`comp-nav-v/...`), non componenti
for (const v of await figma.variables.getLocalVariablesAsync()) names.add(v.name.split('/')[0]);

const page = await figma.getNodeByIdAsync(FOUNDATIONS); await figma.setCurrentPageAsync(page);
const sheets = page.children;

// 1. tavola
for (let i = 0; i < sheets.length; i++) for (let j = i + 1; j < sheets.length; j++) {
  const a = sheets[i], b = sheets[j];
  if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) warn('SOVRAPPOSTE', a.name + ' / ' + b.name);
}
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const lh = l => l.unit === 'PIXELS' ? 'lh ' + l.value + ' px' : l.unit === 'PERCENT' ? 'lh ' + Math.round(l.value) + ' %' : 'lh auto';
const styleCache = {};
const styleOf = async id => styleCache[id] || (styleCache[id] = await figma.getStyleByIdAsync(id));

function textsOutsideInstances(root) {
  const acc = [];
  (function walk(n) { if (n.type === 'INSTANCE') return; if (n.type === 'TEXT') { acc.push(n); return; } if ('children' in n) for (const c of n.children) walk(c); })(root);
  return acc;
}

for (const s of sheets) {
  const sb = s.absoluteBoundingBox;
  // i figli spenti delle istanze non si vedono: contarli inventa sbordi
  figma.skipInvisibleInstanceChildren = true;
  const visibleTexts = s.findAllWithCriteria({ types: ['TEXT'] });
  figma.skipInvisibleInstanceChildren = false;
  for (const t of visibleTexts) {
    if (!t.visible) continue;
    const a = t.absoluteBoundingBox, b = t.parent && t.parent.absoluteBoundingBox; if (!a || !b) continue;
    if (a.x + a.width > b.x + b.width + 1 || a.x < b.x - 1) warn('SBORDO', s.name + ' «' + t.characters.slice(0, 40) + '» oltre il genitore di ' + Math.round(a.x + a.width - (b.x + b.width)));
    else if (a.x + a.width > sb.x + sb.width + 1 || a.y + a.height > sb.y + sb.height + 1) warn('FUORI SCHEDA', s.name + ' «' + t.characters.slice(0, 40) + '»');
  }

  // 2. nomi citati
  for (const t of textsOutsideInstances(s)) {
    for (const m of t.characters.matchAll(/(?:^|[\s`(«·/])((?:\.atom|comp|mod)-[a-z0-9-]+)/g)) {
      const nm = m[1].replace(/[-.]+$/, '');
      if (!names.has(nm) && ![...names].some(x => x.startsWith(nm + '-') || x.startsWith(nm + '/'))) warn('NOME', s.name + ' cita ' + nm + ' che non esiste');
    }
  }

  // 3. fantasmi e 6. celle contro varianti
  const shown = {};
  for (const i of s.findAllWithCriteria({ types: ['INSTANCE'] })) {
    const m = await i.getMainComponentAsync();
    if (!m || (!m.remote && !m.parent)) { warn('FANTASMA', s.name + ' ' + i.name + ' ' + i.id); continue; }
    if (m.remote) continue;
    const set = m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent : null;
    if (!set) continue;
    let x = i.parent, nested = false; while (x && x !== s) { if (x.type === 'INSTANCE') { nested = true; break; } x = x.parent; }
    if (nested) continue;
    (shown[set.id] = shown[set.id] || { set, v: new Set() }).v.add(m.id);
  }
  for (const k in shown) {
    const { set, v } = shown[k];
    if (v.size < set.children.length && v.size >= Math.ceil(set.children.length / 2)) warn('CELLE', s.name + ' mostra ' + v.size + ' varianti su ' + set.children.length + ' di ' + set.name);
  }

  // 4. righe di specifica
  for (const t of textsOutsideInstances(s)) {
    if (!/^\d+(\.\d+)?px  ·  /.test(t.characters)) continue;
    let row = t.parent, st = null;
    for (let k = 0; k < 3 && !st && row; k++) {
      for (const n of row.findAll(n => n.type === 'TEXT' && typeof n.textStyleId === 'string' && n.textStyleId)) {
        const y = await styleOf(n.textStyleId); if (y && !y.name.startsWith('.documentation')) { st = y; break; }
      }
      if (!st) row = row.parent;
    }
    if (!st) { warn('SPEC', s.name + ' «' + t.characters + '» senza campione'); continue; }
    const want = (Math.round(st.fontSize * 100) / 100) + 'px  ·  ' + st.fontName.style + '  ·  ' + lh(st.lineHeight);
    if (!t.characters.startsWith(want)) warn('SPEC', st.name + ': scheda «' + t.characters + '», stile «' + want + '»');
  }

  // 5. swatch
  for (const sw of s.findAll(n => n.name === 'sw')) {
    const chip = sw.findOne(n => n.type !== 'TEXT' && 'fills' in n && n.fills.length && n.fills[0].type === 'SOLID') || sw;
    const p = chip.fills && chip.fills[0];
    if (!p || !p.boundVariables || !p.boundVariables.color) { warn('SWATCH', s.name + ' ' + sw.id + ' senza binding'); continue; }
    const label = sw.findAll(n => n.type === 'TEXT').map(n => n.characters).find(c => /^#[0-9A-F]{6}$/i.test(c));
    if (label && label.toUpperCase() !== hex(p.color)) warn('SWATCH', s.name + ' ' + sw.id + ' dice ' + label + ', vale ' + hex(p.color));
  }
}

return out.length ? out.length + ' rilievi\n' + out.join('\n') : 'Foundations: nessun rilievo (' + sheets.length + ' schede)';
