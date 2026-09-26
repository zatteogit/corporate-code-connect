// Transizioni del prototipo del menu, dai valori misurati sul kit e sulla produzione (in use_figma). Nato il 26/09.
//
// Misure (DOM, `transition` calcolata e prova col puntatore vero, 26/09):
//   - voci e titoli del drilldown (`li a`, `li button`, `.heading a`): `transition: 0s` nel kit e in produzione;
//   - «Indietro» fisso del drilldown (`.drilldown-section-pinned .btn`): nessuna transizione;
//   - `.btn` in generale: `0.15s ease-in-out` (Bootstrap);
//   - hover di header e barra federata: nessuna transizione;
//   - apertura e chiusura del menu: in produzione `all 0.4s ease-in` (il kit apre di colpo; sull'header vince la
//     produzione, decisione del 24/09);
//   - pannello «I nostri siti» (`.side-offcanvas`): `transform` e `opacity` `0.4s ease-out`. In Figma si rende con
//     una dissolvenza: lo scorrimento del pannello non si può animare senza spostare anche l'header.
// Aggiunge il clic su «I nostri siti» (barra federata) verso il pannello, che mancava.
// Ripetibile: riscrive solo le reazioni che cambiano; si ferma a 40 s e dice cosa resta.
const SEZ = { '16251:122262': '00.00 - sites menu', '16251:122263': '00.00 - sites' };
const T = (type, duration, easing) => ({ type, duration, easing: { type: easing } });
const MENU = T('DISSOLVE', 0.4, 'EASE_IN'), SITI = T('DISSOLVE', 0.4, 'EASE_OUT'), BTN = T('DISSOLVE', 0.15, 'EASE_IN_AND_OUT');
const dentro = (n, nome) => { for (let p = n.parent; p; p = p.parent) if (p.name === nome) return true; return false; };
// undefined = lascia com'è
function regola(n, trig) {
  const s = n.name;
  if (/\.atom-nav-v-li|\.atom-nav-menu-heading|^Lorem ipsum$/.test(s)) return null;
  if (trig === 'ON_CLICK' && /\.atom-main-menu-item|^menu-icon$|009a-close/.test(s)) return MENU;
  if (/\.btn-close/.test(s) || (trig === 'ON_CLICK' && /fedbar-object/.test(s))) return SITI;
  if (trig === 'ON_HOVER' && /\.atom-main-menu-item|fedbar-object|\.atom-top-menu-action/.test(s)) return null;
  if (/\.atom-button|CTA-button/.test(s)) return dentro(n, '.drilldown-section-pinned') ? null : BTN;
  return undefined;
}
const esiste = {};
const uguale = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);
figma.skipInvisibleInstanceChildren = false;
const t0 = Date.now(); let cambiate = 0, nodi = 0, aggiunte = 0, finito = true;
for (const [id, nomeSiti] of Object.entries(SEZ)) {
  const sez = await figma.getNodeByIdAsync(id);
  const siti = sez.children.find(f => f.name === nomeSiti);
  const menu = sez.children.find(f => f.name === '00.01 - main menu');
  for (const f of sez.children.filter(n => n.type === 'FRAME')) {
    if (Date.now() - t0 > 40000) { finito = false; break; }
    const nodiConReazioni = f.findAll(x => x.reactions && x.reactions.length > 0);
    for (const x of nodiConReazioni) for (const r of x.reactions) for (const a of r.actions || []) if (a && a.destinationId && !(a.destinationId in esiste)) esiste[a.destinationId] = !!(await figma.getNodeByIdAsync(a.destinationId));
    for (const n of f.findAll(x => x.reactions && x.reactions.length > 0 || /^button\.fedbar-object/.test(x.name))) {
      const vecchie = n.reactions || [];
      let mod = false;
      const nuove = vecchie.map(r => ({ trigger: r.trigger, actions: (r.actions || []).map(a => {
        if (!a || a.type !== 'NODE') return a;
        if (a.destinationId && !esiste[a.destinationId]) { mod = true; return null; }   // destinazione cancellata
        // Figma rifiuta NAVIGATE verso la schermata stessa: dalla Home il comando «Menu» apre il menu, il resto si toglie
        if (a.navigation === 'NAVIGATE' && a.destinationId === f.id) {
          mod = true;
          if (/\.atom-main-menu-item/.test(n.name) && dentro(n, 'hamburger') && menu) a = Object.assign({}, a, { destinationId: menu.id });
          else return null;
        }
        const t = regola(n, r.trigger && r.trigger.type);
        if (t === undefined || uguale(a.transition, t)) return a;
        mod = true; cambiate++; return Object.assign({}, a, { transition: t });
      }).filter(Boolean) })).filter(r => r.actions.length);
      // «I nostri siti»: clic verso il pannello, dove non c'è già (non dalle schermate del pannello, che copre il comando)
      if (/^button\.fedbar-object/.test(n.name) && siti && !f.name.startsWith('00.00') &&!nuove.some(r => r.trigger && r.trigger.type === 'ON_CLICK')) {
        nuove.push({ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: siti.id, navigation: 'NAVIGATE', transition: SITI, resetVideoPosition: false }] });
        mod = true; aggiunte++;
      }
      if (mod) { await n.setReactionsAsync(nuove); nodi++; }
    }
  }
}
return { cambiate, nodi, aggiunte, finito, s: Math.round((Date.now() - t0) / 1000) };
