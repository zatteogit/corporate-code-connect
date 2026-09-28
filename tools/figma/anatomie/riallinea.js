// Dopo le anatomie (o dopo qualunque lavoro che cambia l'altezza di una coppia): rimette in colonna le coppie
// «pair · …» di ogni section alle altezze vere, porta sotto il resto, ridimensiona le section e le rimette in fila
// sulla page (gutter 320). Le altezze lette subito dopo la costruzione possono essere vecchie: questo passaggio va fatto
// in una chiamata separata. Restituisce le coppie spostate e le sovrapposizioni rimaste (devono essere zero).
const PAGES = ['17941:16836', '17941:16838', '17941:16839', '13194:219962', '18459:201', '4292:29517'];
const out = { moved: [], ov: [], pairs: 0, loose: [] };
for (const id of PAGES) {
  const pg = await figma.getNodeByIdAsync(id);
  for (const sec of pg.children) {
    const pairs = sec.children.filter(c => c.name.startsWith('pair · ')).sort((a, b) => a.y - b.y);
    out.pairs += pairs.length; if (!pairs.length) continue;
    let y = 160, moved = 0;
    for (const p of pairs) { if (Math.abs(p.y - y) > 0.5) moved++; p.y = y; y += p.height + 120; }
    let xr = pairs[0].x;
    for (const n of sec.children.filter(c => !c.name.startsWith('pair · ') && !c.name.startsWith('guide · '))) {
      n.y = y; n.x = xr; xr += n.width + 80;
      if (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') out.loose.push(sec.name + ': ' + n.name);
    }
    sec.resizeWithoutConstraints(Math.max(...sec.children.map(c => c.x + c.width)) + 160, Math.max(...sec.children.map(c => c.y + c.height)) + 160);
    if (moved) out.moved.push(sec.name + ': ' + moved);
    const c = sec.children;
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
      const a = c[i], b = c[j];
      if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) out.ov.push(sec.name + ': ' + a.name + ' × ' + b.name);
    }
  }
  const s = [...pg.children].sort((a, b) => a.x - b.x); let x = 0;
  for (const c of s) { c.x = x; c.y = 0; x += c.width + 320; }
}
return JSON.stringify(out);
