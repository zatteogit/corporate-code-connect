// Scioglimento dei FILL congelati in larghezza (in use_figma). Nato il 26/09 nello stress test delle board.
// Dopo un `resize` di massa delle board, figli `FILL` restano alla larghezza di prima (header e footer a 414 dentro una
// board da 360, senza nessun `minWidth`): è il latch, non il disegno. Si scende dall'alto (prima il genitore, poi i
// figli) e, dove un figlio `FILL` di un genitore verticale non è largo quanto lo spazio che gli spetta
// (larghezza del genitore − padding, stretta fra `minWidth` e `maxWidth`), si fa il giro `FIXED` → `FILL`.
// Nei genitori orizzontali lo spazio si divide fra più figli: si fa il giro su tutti i `FILL` della riga se la somma
// non torna. Dopo, passare rastrello.js sui testi. Definire in testa: const BOARD = [['<id section>', '<nome board>'], …]
// oppure const SEZIONI = [...] e const MODO = '<modeId>' per prendere tutte le board appuntate su quel modo.
figma.skipInvisibleInstanceChildren = true;
const lista = [];
if (typeof BOARD !== 'undefined') for (const [sid, nm] of BOARD) { const s = await figma.getNodeByIdAsync(sid); const f = s.children.find(x => x.name === nm); if (f) lista.push(f); }
if (typeof SEZIONI !== 'undefined') for (const sid of SEZIONI) { const s = await figma.getNodeByIdAsync(sid); for (const f of s.children) if (f.type === 'FRAME' && (f.explicitVariableModes || {})['VariableCollectionId:2018:2'] === MODO) lista.push(f); }
const giro = n => { try { n.layoutSizingHorizontal = 'FIXED'; n.layoutSizingHorizontal = 'FILL'; return true; } catch (e) { return false; } };
const out = [];
for (const f of lista) {
  const h0 = f.height; let toccati = 0;
  (function scendi(n) {
    if (!('children' in n) || n.visible === false) return;
    if ('layoutMode' in n && (n.layoutMode === 'VERTICAL' || n.layoutMode === 'HORIZONTAL')) {
      const interno = n.width - (n.paddingLeft || 0) - (n.paddingRight || 0);
      const figli = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
      if (n.layoutMode === 'VERTICAL') {
        for (const c of figli) if (c.layoutSizingHorizontal === 'FILL') {
          const atteso = Math.min(Math.max(interno, c.minWidth || 0), c.maxWidth || Infinity);
          if (Math.abs(c.width - atteso) > 0.6 && giro(c)) toccati++;
        }
      } else if (n.layoutWrap !== 'WRAP') {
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
