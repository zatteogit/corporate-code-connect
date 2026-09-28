// Stress test, giro completo in una chiamata (use_figma): resize + scioglimento in larghezza (stress-larghezza.js), poi
// scioglimento in altezza e rastrello. Nato il 26/09 (CODA 4.374: senza gli ultimi due la prova misurava latch).
// Una banda per chiamata, per stare nei 60 s. Ripetibile.
// Stress test delle board (in use_figma): porta tutte le board di una o più bande a una larghezza, o le riporta alla base.
// Nato il 26/09. PROVA: { xs: 575, sm: 576, … } — per ogni banda la larghezza di prova, oppure 'base' per tornare alla
// board di progetto. Più bande in una chiamata sola, ma attenzione ai 60 s: lo script è ripetibile (salta le board già
// alla larghezza chiesta), e un timeout non si annulla, quindi si rilancia uguale.
// La banda di una board è il modo di Responsive che appunta (v. board-migra.js). Le board legate a una variabile di
// larghezza (Layout, prototipo desktop) si lasciano stare: la prova è sulle pagine. Il `HUG` in altezza resta HUG.
// SEZIONI: le section da provare (di norma le «… - Esempi» di Pages e «Menu - Esempi»).
// Dopo il `resize` passa lo scioglimento in larghezza (v. scioglimento-larghezza.js): senza, figli `FILL` restano alla
// larghezza di prima e lo stress test misura il latch, non il disegno (26/09: header e footer a 414 in una board da 360).
// Il latch è anche di posizione: le row centrate di un carosello restavano a x=114 (il centro a 744) in una board da 576,
// e i FILL di una WRAP restavano larghi 744. Si controllano larghezza e x attesa nei genitori verticali, e i FILL che
// sbordano nelle WRAP.
// ⚠ Dopo questo script, prima di misurare: scioglimento.js (HUG in altezza) e rastrello.js, per ultimo. Senza, a 360 le
// card restavano alte come a 414 coi titoli già su tre righe (+78 su un carosello giusto, 26/09).
const PROVA = __PROVA__, SEZIONI = __SEZIONI__;
const BASE = { xs: 414, sm: 744, md: 834, lg: 1024, xl: 1368, xxl: 1512 };
const MODO = { xs: '2018:0', sm: '2018:1', md: '2018:2', lg: '2018:3', xl: '2018:4', xxl: '2018:5' };
const resp = 'VariableCollectionId:2018:2';
const DAMODO = Object.fromEntries(Object.entries(MODO).map(([b, m]) => [m, b]));
const out = [], mosse = [];
for (const sid of SEZIONI) {
  const s = await figma.getNodeByIdAsync(sid);
  for (const f of s.children) {
    const banda = f.type === 'FRAME' && DAMODO[(f.explicitVariableModes || {})[resp]];
    if (!banda || !(banda in PROVA)) continue;
    if (f.boundVariables && f.boundVariables.width) continue;
    const larg = PROVA[banda] === 'base' ? BASE[banda] : PROVA[banda];
    // le board già alla larghezza chiesta non si ridimensionano, ma lo scioglimento passa anche su di loro (ripetibile)
    if (Math.round(f.width) !== larg) { const hug = f.layoutSizingVertical === 'HUG'; f.resize(larg, f.height); if (hug) f.layoutSizingVertical = 'HUG'; out.push(f.name); }
    mosse.push(f);
  }
}
figma.skipInvisibleInstanceChildren = true;
const giro = n => { try { n.layoutSizingHorizontal = 'FIXED'; n.layoutSizingHorizontal = 'FILL'; return true; } catch (e) { return false; } };
const giroFisso = n => { if (n.type === 'TEXT') return false; try { const w = n.width, s = n.layoutSizingHorizontal; n.resize(w + 1, n.height); n.resize(w, n.height); if (s === 'HUG') n.layoutSizingHorizontal = 'HUG'; return true; } catch (e) { return false; } };
let sciolti = 0;
for (const f of mosse) (function scendi(n) {
  if (!('children' in n) || n.visible === false) return;
  if ('layoutMode' in n && (n.layoutMode === 'VERTICAL' || n.layoutMode === 'HORIZONTAL')) {
    const interno = n.width - (n.paddingLeft || 0) - (n.paddingRight || 0);
    const figli = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
    if (n.layoutMode === 'VERTICAL') {
      for (const c of figli) {
        const a = c.layoutSizingHorizontal === 'FILL' ? Math.min(Math.max(interno, c.minWidth || 0), c.maxWidth || Infinity) : c.width;
        const al = n.counterAxisAlignItems, pl = n.paddingLeft || 0;
        const x = al === 'CENTER' ? pl + (interno - a) / 2 : al === 'MAX' ? n.width - (n.paddingRight || 0) - a : pl;
        // larghezza o posizione rimaste a prima del resize: il giro FIXED → FILL (o FILL → FIXED → FILL) rifà il layout
        if ((c.layoutSizingHorizontal === 'FILL' && Math.abs(c.width - a) > 0.6) || (a <= interno + 0.6 && Math.abs(c.x - x) > 0.6)) {
          if (c.layoutSizingHorizontal === 'FILL' ? giro(c) : giroFisso(c)) sciolti++;
        }
      }
    } else if (n.layoutWrap === 'WRAP') {
      const fill = figli.filter(c => c.layoutSizingHorizontal === 'FILL');
      // sempre: un FILL rimasto stretto (600 in una board tornata da 1200 a 1368) non si riconosce da un controllo
      // sullo sbordo, e in una WRAP la larghezza attesa dipende dalla riga in cui cade
      for (const c of fill) if (giro(c)) sciolti++;
    } else {
      const fill = figli.filter(c => c.layoutSizingHorizontal === 'FILL');
      const somma = figli.reduce((t, c) => t + c.width, 0) + (n.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 0 : n.itemSpacing * (figli.length - 1));
      if (fill.length && Math.abs(somma - interno) > 0.6) for (const c of fill) if (giro(c)) sciolti++;
    }
  }
  for (const c of n.children) scendi(c);
})(f);

// giro completo (CODA 4.374): dopo lo scioglimento in larghezza, quello in altezza e il rastrello, per ultimo
function atteso(n) {
  const kids = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE'); if (!kids.length) return null;
  const pad = n.paddingTop + n.paddingBottom;
  if (n.layoutMode === 'VERTICAL') { if (n.layoutWrap === 'WRAP') return null; const gap = n.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 0 : n.itemSpacing; return pad + kids.reduce((s, c) => s + c.height, 0) + gap * (kids.length - 1); }
  if (n.layoutMode === 'HORIZONTAL') { if (n.layoutWrap === 'WRAP') return null; return pad + Math.max(...kids.map(c => c.height)); }
  return null;
}
let hug = 0, rastrellati = 0;
for (const f of mosse) {
  const post = []; (function w(n) { if ('children' in n) for (const c of n.children) if (c.visible) w(c); post.push(n); })(f);
  for (const n of post) { if (n === f || !('layoutMode' in n) || n.layoutMode === 'NONE' || n.layoutMode === 'GRID') continue;
    if (n.layoutSizingVertical === 'HUG') { const e = atteso(n); if (e !== null && Math.abs(n.height - Math.max(e, n.minHeight || 0)) > 0.6) { try { n.layoutSizingVertical = 'FIXED'; n.layoutSizingVertical = 'HUG'; hug++; } catch (e) {} } } }
  f.findAll(n => n.type === 'TEXT');
  for (const t of f.findAll(n => n.type === 'TEXT')) { if (!t.visible || !t.characters) continue; const sg = t.getStyledTextSegments(['fontName']); if (sg.length !== 1) continue;
    try { await figma.loadFontAsync(sg[0].fontName); const c = t.characters; t.characters = c + ' '; t.characters = c; rastrellati++; } catch (e) {} }
}
return { prova: PROVA, board: out.length, sciolti, hug, rastrellati, altezze: mosse.map(f => [f.name, Math.round(f.width), Math.round(f.height * 100) / 100]) };
