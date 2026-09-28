// Secondo passaggio delle anatomie (28/09): ridisegna misure e richiami di ogni coppia sulla geometria assestata.
// Serve perché nella chiamata che costruisce la coppia i testi dell'istanza non sono ancora andati a capo alla
// larghezza nuova (commento dell'utente sulla tabella: misure 54 più in basso, due righe di tabella), e il rastrello
// dentro un'istanza annidata non si può fare (riscrivere un testo rigenera il sottoalbero). Va lanciato in una
// chiamata separata dopo costruisci.js; componi.mjs --misure mette davanti LISTA e le funzioni di geometria del motore.
// Tocca solo i nodi «misura ·» e «richiamo …» dentro «specimen»: ripeterlo è innocuo.
async function ridisegna(CASI) {
  const sec = await figma.getNodeByIdAsync(CASI.section);
  let page = sec; while (page.type !== 'PAGE') page = page.parent;
  await figma.setCurrentPageAsync(page);
  const out = [];
  for (const pair of sec.children.filter(c => c.name.startsWith('pair · '))) {
    const name = pair.name.slice(7);
    if (CASI.solo && !CASI.solo.includes(name)) continue;
    const cfg = (CASI.componenti || {})[name] || {};
    const spec = pair.findOne(n => n.name === 'specimen');
    const inst = spec && spec.children.find(c => c.type === 'INSTANCE');
    if (!inst) { out.push(name + ': specimen senza istanza'); continue; }
    const note = spec.parent.findOne(n => n.type === 'TEXT' && /ingrandita/.test(n.characters));
    SCALE = Number(spec.getSharedPluginData('anatomie', 'scale')) || (note ? Number((note.characters.match(/ingrandita (\d+)/) || [])[1]) || 1 : 1);
    const old = spec.children.filter(c => c.name.startsWith('misura ·') || c.name.startsWith('valore ·') || c.name.startsWith('richiamo '));
    for (const o of old) o.remove();
    let parts = cfg.parts;
    if (!parts) parts = [{ title: 'Contenitore', path: [] }].concat(inst.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE').slice(0, 5).map(c => ({ title: c.name, path: [c.name] })));
    const flow = inst.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
    const resolved = [];
    for (const p of parts) {
      const node = p.path ? byPath(inst, p.path) : p.find ? inst.findOne(n => n.name === p.find && n.visible) : p.child !== undefined ? flow[p.child] : null;
      if (node) resolved.push({ ...p, node, path: p.path || pathOf(node, inst) }); else out.push(name + ': parte non trovata ' + p.title);
    }
    measuresOf(inst, spec, true);
    for (const r of resolved) if (r.path.length && r.node.parent.id === inst.id) measuresOf(r.node, spec, false);
    const used = { left: [], right: [], top: [], bottom: [] };
    resolved.forEach((r, i) => { if (!callout(spec, i + 1, r.node, inst, used)) out.push(name + ': richiamo ' + (i + 1) + ' senza posto'); });
    const now = spec.children.filter(c => c.name.startsWith('misura ·') || c.name.startsWith('valore ·') || c.name.startsWith('richiamo ')).length;
    if (now !== old.length) out.push(name + ': ' + old.length + ' → ' + now + ' segni');
  }
  SCALE = 1;
  return { section: sec.name, log: out };
}
const esiti = [];
for (const C of LISTA) esiti.push(await ridisegna(C));
return JSON.stringify(esiti);
