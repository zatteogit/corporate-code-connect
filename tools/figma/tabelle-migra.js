// Migra le righe di tabella dalle main dedicate (per pagina o per numero di colonne) alla riga generica
// `.atom-table-row` con lo slot `cells` di `.atom-table-cell` (commento del 25/09: niente declinazioni ad hoc).
// Per ogni istanza vecchia: stessa posizione nel genitore, stesse celle (tipo, testo con i suoi segmenti,
// icona, larghezza legata alla stessa variabile, padding), poi si toglie la vecchia. Si definiscono in testa
// ROW_ID (riga generica), CELL_SET e ROOTS (nodi in cui cercare le istanze vecchie).
async function migraTabelle(ROW_ID, CELL_SET, ROOTS, OLD_IDS) {
  figma.skipInvisibleInstanceChildren = false
  const row = await figma.getNodeByIdAsync(ROW_ID)
  const cells = await figma.getNodeByIdAsync(CELL_SET)
  const variant = (type, content, striped) => cells.children.find(c => c.name === `type=${type}, content=${content}, striped=${striped}`)
  const textProp = Object.keys(cells.componentPropertyDefinitions).find(k => k.startsWith('text#'))
  const iconProp = Object.keys(cells.componentPropertyDefinitions).find(k => k.startsWith('icon#'))
  const oldSet = new Set(OLD_IDS)
  let fatte = 0
  const log = []
  for (const rid of ROOTS) {
    const root = await figma.getNodeByIdAsync(rid)
    if (!root) continue
    const olds = root.findAll(n => n.type === 'INSTANCE' && n.mainComponent && (oldSet.has(n.mainComponent.id) || (n.mainComponent.parent && oldSet.has(n.mainComponent.parent.id))))
    for (const old of olds) {
      if (!old.parent) continue
      const main = old.mainComponent
      const striped = /striped=true/.test(main.name) ? 'true' : 'false'
      const specs = []
      for (let k = 0; k < main.children.length; k++) {
        const mc = main.children[k], oc = old.children[k]
        if (!oc || !oc.visible) continue
        const t = oc.findOne(n => n.type === 'TEXT')
        const ic = oc.findOne(n => n.type === 'INSTANCE')
        const type = mc.name === 'row-header' ? 'th-row' : (t && t.name === 'title') ? 'th-col' : 'td'
        specs.push({
          type, content: t ? 'text' : 'icon', striped: type === 'th-col' ? 'false' : striped,
          text: t ? t.characters : null,
          segs: t ? t.getStyledTextSegments(['fontName']) : null,
          icon: ic ? (await ic.getMainComponentAsync()).id : null,
          wvar: mc.boundVariables && mc.boundVariables.width ? mc.boundVariables.width.id : null,
          fixedW: mc.layoutSizingHorizontal === 'FIXED' ? oc.width : null,
          pad: [oc.paddingLeft, oc.paddingRight],
          vsz: oc.layoutSizingVertical,
        })
      }
      const parent = old.parent, idx = parent.children.findIndex(c => c.id === old.id)
      const nr = row.createInstance()
      parent.insertChild(idx, nr)
      if (parent.layoutMode && parent.layoutMode !== 'NONE') nr.layoutSizingHorizontal = 'FILL'; else { nr.x = old.x; nr.y = old.y; nr.resize(old.width, nr.height) }
      nr.name = old.name
      const slot = nr.findOne(n => n.type === 'SLOT' && n.name === 'cells')
      for (const c of [...slot.children]) c.remove()
      for (const s of specs) {
        const ci = variant(s.type, s.content, s.striped).createInstance()
        slot.appendChild(ci)
        if (s.content === 'text') {
          ci.setProperties({ [textProp]: s.text })
          if (s.segs && s.segs.length > 1) {
            const tn = ci.findOne(n => n.type === 'TEXT')
            for (const g of s.segs) { await figma.loadFontAsync(g.fontName); tn.setRangeFontName(g.start, g.end, g.fontName) }
          }
        } else {
          ci.setProperties({ [iconProp]: s.icon })
          ci.layoutSizingVertical = 'FILL'
        }
        if (s.wvar) { ci.layoutSizingHorizontal = 'FIXED'; ci.setBoundVariable('width', await figma.variables.getVariableByIdAsync(s.wvar)) }
        else if (s.fixedW) { ci.layoutSizingHorizontal = 'FIXED'; ci.resize(s.fixedW, ci.height) }
        else ci.layoutSizingHorizontal = 'FILL'
        if (s.content === 'text' && s.vsz === 'FILL') ci.layoutSizingVertical = 'FILL'
        if (s.pad[0] !== 12) ci.paddingLeft = s.pad[0]
        if (s.pad[1] !== 12) ci.paddingRight = s.pad[1]
      }
      log.push([old.id, Math.round(old.height * 100) / 100, Math.round(nr.height * 100) / 100])
      old.remove()
      fatte++
    }
  }
  return { fatte, log }
}
