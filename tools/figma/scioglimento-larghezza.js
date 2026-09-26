// Scioglimento dei FILL congelati in larghezza (in use_figma). Nato il 26/09 nello stress test delle board.
// Dopo un `resize` di massa delle board, figli `FILL` restano alla larghezza di prima (header e footer a 414 dentro una
// board da 360, senza nessun `minWidth`): è il latch, non il disegno. Si scende dall'alto (prima il genitore, poi i
// figli) e, dove un figlio `FILL` di un genitore verticale non è largo quanto lo spazio che gli spetta
// (larghezza del genitore − padding, stretta fra `minWidth` e `maxWidth`), si fa il giro `FIXED` → `FILL`.
// Nei genitori orizzontali lo spazio si divide fra più figli: si fa il giro su tutti i `FILL` della riga se la somma
// non torna; nelle WRAP, su tutti i FILL se uno sborda. Il latch è anche di posizione: un figlio a misura giusta ma alla x
// di prima (row centrate a x=114 in una board da 576) si scioglie col giro, o con un resize di andata e ritorno se è FIXED.
// Dopo, passare rastrello.js sui testi. Definire in testa: const BOARD = [['<id section>', '<nome board>'], …]
// oppure const SEZIONI = [...] e const MODO = '<modeId>' per prendere tutte le board appuntate su quel modo.
figma.skipInvisibleInstanceChildren = true;
const lista = [];
if (typeof BOARD !== 'undefined') for (const [sid, nm] of BOARD) { const s = await figma.getNodeByIdAsync(sid); const f = s.children.find(x => x.name === nm); if (f) lista.push(f); }
if (typeof SEZIONI !== 'undefined') for (const sid of SEZIONI) { const s = await figma.getNodeByIdAsync(sid); for (const f of s.children) if (f.type === 'FRAME' && (f.explicitVariableModes || {})['VariableCollectionId:2018:2'] === MODO) lista.push(f); }
const giro = n => { try { n.layoutSizingHorizontal = 'FIXED'; n.layoutSizingHorizontal = 'FILL'; return true; } catch (e) { return false; } };
const giroFisso = n => { if (n.type === 'TEXT') return false; try { const w = n.width, s = n.layoutSizingHorizontal; n.resize(w + 1, n.height); n.resize(w, n.height); if (s === 'HUG') n.layoutSizingHorizontal = 'HUG'; return true; } catch (e) { return false; } };
const out = [];
for (const f of lista) {
  const h0 = f.height; let toccati = 0;
  (function scendi(n) {
    if (!('children' in n) || n.visible === false) return;
    if ('layoutMode' in n && (n.layoutMode === 'VERTICAL' || n.layoutMode === 'HORIZONTAL')) {
      const interno = n.width - (n.paddingLeft || 0) - (n.paddingRight || 0);
      const figli = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
      if (n.layoutMode === 'VERTICAL') {
        for (const c of figli) {
          const a = c.layoutSizingHorizontal === 'FILL' ? Math.min(Math.max(interno, c.minWidth || 0), c.maxWidth || Infinity) : c.width;
          const al = n.counterAxisAlignItems, pl = n.paddingLeft || 0;
          const x = al === 'CENTER' ? pl + (interno - a) / 2 : al === 'MAX' ? n.width - (n.paddingRight || 0) - a : pl;
          if ((c.layoutSizingHorizontal === 'FILL' && Math.abs(c.width - a) > 0.6) || (a <= interno + 0.6 && Math.abs(c.x - x) > 0.6)) {
            if (c.layoutSizingHorizontal === 'FILL' ? giro(c) : giroFisso(c)) toccati++;
          }
        }
      } else if (n.layoutWrap === 'WRAP') {
        const fill = figli.filter(c => c.layoutSizingHorizontal === 'FILL');
        if (fill.some(c => c.width > interno + 0.6 || c.x + c.width > n.width + 0.6)) for (const c of fill) if (giro(c)) toccati++;
      } else {
        const fill = figli.filter(c => c.layoutSizingHorizontal === 'FILL');
        const somma = figli.reduce((s, c) => s + c.width, 0) + (n.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 0 : n.itemSpacing * (figli.length - 1));
        if (fill.length && Math.abs(somma - interno) > 0.6) for (const c of fill) if (giro(c)) toccati++;
      }
    }
    for (const c of n.children) scendi(c);
  })(f);
  out.push([f.name, Math.round(f.width), Math.round(h0 * 100) / 100, Math.round(f.height * 100) / 100, toccati]);
}
return out;
