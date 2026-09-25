// Rastrello sui testi dei telai (use_figma): riscrive characters (testo + spazio, poi testo) sui TEXT a un segmento.
// Definire in testa: const FRAMES = [['<id section>', '<nome telaio>'], ...]
figma.skipInvisibleInstanceChildren = true;
const out = [];
for (const [sid, nm] of FRAMES) {
  const sec = await figma.getNodeByIdAsync(sid);
  const fr = sec.children.find(f => f.name === nm);
  if (!fr) { out.push([nm, 'missing']); continue; }
  const h0 = fr.height; let n = 0, skip = 0;
  const texts = fr.findAllWithCriteria({ types: ['TEXT'] });
  for (const t of texts) {
    if (!t.visible || !t.characters) continue;
    const segs = t.getStyledTextSegments(['fontName', 'textStyleId', 'fontSize', 'fills', 'lineHeight', 'letterSpacing']);
    if (segs.length !== 1) { skip++; continue; }
    try {
      await figma.loadFontAsync(segs[0].fontName);
      const c = t.characters; t.characters = c + ' '; t.characters = c; n++;
    } catch (e) { skip++; }
  }
  out.push([nm, Math.round(h0 * 100) / 100, Math.round(fr.height * 100) / 100, n, skip]);
}
return out;
