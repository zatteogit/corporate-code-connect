// Rimappa i legami di variabile da un insieme di variabili a un altro, su un sottoalbero (in `use_figma`).
// Serve a spostare una variabile di collection: Figma non lo fa, quindi se ne crea una gemella nella
// collection giusta e si ripuntano TUTTI i consumatori — fill e stroke (anche per intervallo di testo),
// effetti, e ogni altra proprietà legata (spessori per lato, raggi, …) — prima di cancellare la vecchia.
//
// Ordine, per non creare override inutili: prima i main dal tier più basso (.atom-* → comp-* → mod-*),
// poi il resto delle page, poi le istanze nei telai. Un legame ereditato da un main già rimappato
// risulta già nuovo e non si tocca; quello che resta vecchio su un'istanza è un override vero.
//
// Si definiscono MAP ({vecchioId: nuovoId}) e ROOTS (id dei nodi da percorrere) in testa.
async function rimappa(MAP, ROOTS) {
  const cache = {}
  const nv = async id => cache[id] || (cache[id] = await figma.variables.getVariableByIdAsync(MAP[id]))
  figma.skipInvisibleInstanceChildren = false
  let n = 0, nodi = 0
  const paints = async arr => {
    let tocca = false
    const out = []
    for (const p of arr) {
      const id = p.boundVariables && p.boundVariables.color && p.boundVariables.color.id
      if (id && MAP[id]) { out.push(figma.variables.setBoundVariableForPaint(p, 'color', await nv(id))); tocca = true; n++ }
      else out.push(p)
    }
    return tocca ? out : null
  }
  const uno = async node => {
    let toccato = false
    for (const k of ['fills', 'strokes']) {
      const v = node[k]
      if (Array.isArray(v)) { const r = await paints(v); if (r) { node[k] = r; toccato = true } }
      else if (v === figma.mixed && node.type === 'TEXT' && k === 'fills') {
        for (const s of node.getStyledTextSegments(['fills'])) {
          const r = await paints(s.fills)
          if (r) { node.setRangeFills(s.start, s.end, r); toccato = true }
        }
      }
    }
    if (Array.isArray(node.effects) && node.effects.some(e => e.boundVariables && Object.values(e.boundVariables).some(a => a && MAP[a.id]))) {
      const out = []
      for (let e of node.effects) {
        for (const [f, a] of Object.entries(e.boundVariables || {})) if (a && MAP[a.id]) { e = figma.variables.setBoundVariableForEffect(e, f, await nv(a.id)); n++ }
        out.push(e)
      }
      node.effects = out; toccato = true
    }
    for (const [prop, a] of Object.entries(node.boundVariables || {})) {
      if (['fills', 'strokes', 'effects', 'textRangeFills', 'componentProperties'].includes(prop)) continue
      if (a && !Array.isArray(a) && MAP[a.id]) { node.setBoundVariable(prop, await nv(a.id)); n++; toccato = true }
    }
    if (toccato) nodi++
  }
  for (const rid of ROOTS) {
    const r = await figma.getNodeByIdAsync(rid)
    if (!r) continue
    await uno(r)
    for (const d of r.findAll(() => true)) await uno(d)
  }
  return { legami: n, nodi }
}
