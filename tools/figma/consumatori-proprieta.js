// Consumatori «invisibili alla REST» (in use_figma, sola lettura). Complemento di tools/figma/consumatori.py.
//
// La REST non espone i legami fra una variabile e una **proprietà di componente** di un'istanza (il `breakpoint`
// legato a una STRING di Responsive, una booleana legata a `BS/is-md-up`): nel JSON dei nodi quegli id non
// compaiono proprio. Senza questo giro, 40 e più variabili di Responsive sembrerebbero orfane (26/09).
//
// ROOTS: id di page o di section. Pages non si apre intera (CLAUDE.md): si passano le sue section a gruppi, e lo
// script è ripetibile, quindi un lotto che va in timeout si rifà da solo. Restituisce { idVariabile: conteggio }
// da salvare in JSON e passare a `consumatori.py --proprieta=<file>` (più file separati da virgola si sommano).
const ROOTS = ['17941:16836', '17941:16838', '17941:16839', '13194:219962', '18459:201', '4490:7288', '4292:29517', '17922:95114', '16272:4213', '11412:33493'];
figma.skipInvisibleInstanceChildren = false;
const conta = {};
for (const id of ROOTS) {
  const root = await figma.getNodeByIdAsync(id);
  if (!root) continue;
  if (root.type === 'PAGE') await figma.setCurrentPageAsync(root);
  for (const i of root.findAllWithCriteria({ types: ['INSTANCE'] })) {
    const cp = i.componentProperties;
    for (const k in cp) {
      const b = cp[k].boundVariables && cp[k].boundVariables.value;
      if (b && b.id) conta[b.id] = (conta[b.id] || 0) + 1;
    }
  }
}
return conta;
