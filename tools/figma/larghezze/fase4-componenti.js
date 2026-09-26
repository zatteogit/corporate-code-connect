const D = {"overlay":["4419:34863","4419:35561","4419:37712","17323:22936","17328:2198","17330:22912","17331:22868"],"photo":["4353:182812","17323:22924","17328:2188","17331:22858","18080:27859","18080:27874","18080:27885","18080:27863","18080:50189","18087:27948","18111:32878","18114:33159","18114:33430","18114:33708","18114:33977","18114:34238","18118:57292","18118:57591","18118:57883","18118:58167","18118:58449","18118:58738","18123:59215","18123:59515","18123:59808","18123:60087","18123:60364","18123:60648"],"modal":["18460:38","18460:79","18460:110","18460:143","18460:176","18460:209","18460:242","18460:263","18460:284","18460:305"],"off":["18501:10576","18502:10476","18501:10453"],"strip":["18344:10522","18344:10727"],"layer":["18344:10523","18344:10524","18344:10525"],"inset":["18344:10521","18344:10726"],"insetTela":["18345:90761","18345:90809","18345:90858","18345:90907","18345:91069","18345:91232","18499:10066","18497:90000","18499:10331","18499:10601","18499:10870","18499:11138","18499:11405","18499:11670","18499:11943","18499:12216","18499:12489","18499:12768","18499:13040","18499:13319","18499:13594","18499:13870","18499:14145","18499:14420","18499:14709","18499:14988","18499:15265","18499:15550","18499:15835","18499:16115","18499:16392","18499:16674","18499:16951","18499:17229","18499:17512","18502:90378","18502:90285","18502:90460","18502:90543","18502:90625","18502:90706","18502:90785","18502:90864","18502:90939","18502:91015","18502:91090","18502:91165","18502:91240","18502:91315","18502:91396","18502:91470","18502:91546","18502:91628","18502:91703","18502:91783","18502:91865","18502:91942","18502:92016","18502:92095","18502:92182","18502:92259","18502:92334","18502:92417","18502:92541"],"cardmax":["13194:116101","13194:116485","13194:116699","13194:117085","13194:117469","13194:118393","13194:118777","13194:118991","13194:119377","13194:119761","13194:120690","13194:121074","13194:121288","13194:121674","13194:122058"],"floor2":["16496:77877","16496:77888","16496:77924","16496:77927","16496:77930","16496:77933","16496:77936","16496:77939","18358:92523","18358:92553","18358:92583","18358:92610","16331:119650","16331:119662","16331:119674","16331:119689","18358:92634","18358:92658","18358:92682","18358:92703","18358:93607","18358:93624","7530:43052","7525:124845","7530:42598","7530:43064","7525:124847","7530:42610","7530:43076","7525:124869","7530:42622","7530:43088","7525:124858","7530:42634","7530:43100","7527:4068","7530:42646","7530:43113","7527:4086","7530:42659","7530:43126","7530:11528","7530:42672","7530:43139","7530:11539","7530:42685","7530:43152","7530:11572","7530:42698","7530:43165","7530:11583","7530:42711","7535:4680","7535:4689","7535:4701","7530:43178","7530:12084","7530:42724","18421:87026","18421:87037","18421:87050","7530:43313","7530:43379","7530:43448","7530:43520","7530:43592","7535:4726","7530:43628"],"acc8":["13194:117877","13194:117879","13194:117881","13194:117883","13194:117885","13194:120169","13194:120171","13194:120173","13194:120175","13194:120177","13194:122466","13194:122468","13194:122470","13194:122472","13194:122474","13194:129676","13194:129678","13194:129680","13194:129780","13194:129782","13194:129784","13194:130058","13194:130060","13194:130062","13194:130229","13194:130231","13194:130233"],"v":{"comp-intro/card-overlay/width":"VariableID:17720:38","mod-intro/photo/col-width":"VariableID:18051:49587","mod-modal/dialog-width":"VariableID:18459:194","mod-side-offcanvas/width":"VariableID:18501:10452","mod-drilldown-menu/strip-width":"VariableID:18343:44","mod-drilldown-menu/layer-width":"VariableID:18498:9658","mod-intro/abstract/width":"VariableID:4166:33930","mod-intro/headings/width":"VariableID:4319:94045","mod-visual/minimal/text-width":"VariableID:17389:38","comp-card-icon/max-width":"VariableID:17527:38","BS/spacer/2":"VariableID:2808:4536","BS/container/max-width":"VariableID:2018:9"}};

const R = 'VariableCollectionId:2018:2';
const col = await figma.variables.getVariableCollectionByIdAsync(R);
const V = {}; for (const [k, id] of Object.entries(D.v)) V[k] = await figma.variables.getVariableByIdAsync(id);
const log = { xs: {}, n: {}, note: [], err: [] };
const conta = k => log.n[k] = (log.n[k] || 0) + 1;
const get = async id => { const n = await figma.getNodeByIdAsync(id); if (!n) log.err.push(id + ' assente'); return n; };
const fillCap = (n, v, mx) => { n.setBoundVariable('width', null); n.layoutSizingHorizontal = 'FILL'; n.maxWidth = mx; n.setBoundVariable('maxWidth', v); };
// 1. tetti: a xs nessuno
for (const k of ['comp-intro/card-overlay/width', 'mod-intro/photo/col-width', 'mod-modal/dialog-width', 'mod-side-offcanvas/width', 'mod-drilldown-menu/layer-width', 'mod-intro/abstract/width', 'mod-intro/headings/width', 'mod-visual/minimal/text-width']) {
  log.xs[k] = V[k].valuesByMode['2018:0']; V[k].setValueForMode('2018:0', 9999);
}
// 2. card-overlay dell'intro: FILL col tetto; dove il genitore la centra, 8 per lato (calc(100% - 1rem) del kit)
for (const id of D.overlay) { const n = await get(id); if (!n) continue;
  try { const p = n.parent; fillCap(n, V['comp-intro/card-overlay/width'], 330);
    if (p.layoutMode === 'VERTICAL' && p.counterAxisAlignItems === 'CENTER' && !p.paddingLeft && !p.paddingRight) { p.setBoundVariable('paddingLeft', V['BS/spacer/2']); p.setBoundVariable('paddingRight', V['BS/spacer/2']); conta('overlay-pad'); }
    conta('overlay'); } catch (e) { log.err.push('overlay ' + id + ': ' + e.message.slice(0, 60)); } }
// 3. colonna dell'intro fotografica
for (const id of D.photo) { const n = await get(id); if (!n) continue;
  try { fillCap(n, V['mod-intro/photo/col-width'], 475); conta('photo'); } catch (e) { log.err.push('photo ' + id + ': ' + e.message.slice(0, 60)); } }
// 4. modale: le varianti restano a misura (500 del kit, anteprima), le istanze vanno a FILL col tetto e 8 per lato
for (const id of D.modal) { const n = await get(id); if (!n) continue;
  try {
    if (n.type === 'COMPONENT') { n.setBoundVariable('width', null); n.resize(500, n.height); conta('modal-main'); continue; }
    const p = n.parent; fillCap(n, V['mod-modal/dialog-width'], 1140);
    if (p.layoutMode && p.layoutMode !== 'NONE' && !p.paddingLeft && !p.paddingRight) { p.setBoundVariable('paddingLeft', V['BS/spacer/2']); p.setBoundVariable('paddingRight', V['BS/spacer/2']); conta('modal-pad'); }
    log.note.push('modal genitore ' + p.name + ' ' + p.layoutMode + ' ' + p.counterAxisAlignItems + '/' + p.primaryAxisAlignItems);
    conta('modal'); } catch (e) { log.err.push('modal ' + id + ': ' + e.message.slice(0, 60)); } }
// 5. offcanvas dei siti
for (const id of D.off) { const n = await get(id); if (!n) continue;
  try {
    if (n.type === 'COMPONENT') { n.setBoundVariable('width', null); n.resize(548, n.height); conta('off-main'); continue; }
    log.note.push('off genitore ' + n.parent.name + ' ' + n.parent.layoutMode + ' pos ' + n.layoutPositioning);
    if (n.layoutPositioning === 'ABSOLUTE' || !n.parent.layoutMode || n.parent.layoutMode === 'NONE') { log.note.push('off lasciato: assoluto'); continue; }
    fillCap(n, V['mod-side-offcanvas/width'], 548); conta('off'); } catch (e) { log.err.push('off ' + id + ': ' + e.message.slice(0, 60)); } }
// 6. drilldown: niente più inset-left; striscia = container (FILL col tetto) centrata; a md la col-md-8 sta a sinistra (240 a destra)
let pad = (await figma.variables.getLocalVariablesAsync('FLOAT')).find(x => x.name === 'mod-drilldown-menu/strip-pad-end');
if (!pad) {
  pad = figma.variables.createVariable('mod-drilldown-menu/strip-pad-end', col, 'FLOAT'); pad.scopes = ['GAP'];
  pad.description = 'Spazio a destra delle colonne del drilldown dentro il container: a md il pannello è col-md-8 (480 su 720) e sta al bordo sinistro del container, quindi 240; altrove 0 (xs/sm una colonna a tutta larghezza, da lg tre colonne che riempiono il container). Costante del kit: da sm il container è fisso.';
  for (const [m, x] of Object.entries({ '2018:0': 0, '2018:1': 0, '2018:2': 240, '2018:3': 0, '2018:4': 0, '2018:5': 0 })) pad.setValueForMode(m, x);
}
for (const id of D.inset) { const n = await get(id); if (!n) continue;
  n.setBoundVariable('paddingLeft', null); n.paddingLeft = 0; n.primaryAxisAlignItems = 'CENTER'; conta('dd-variante'); }
for (const id of D.strip) { const n = await get(id); if (!n) continue;
  const fondo = (n.fills || []).some(f => f.visible !== false && (f.opacity === undefined || f.opacity > 0));
  if (fondo) log.note.push('striscia con fondo: ' + n.name);
  fillCap(n, V['BS/container/max-width'], 1320); n.setBoundVariable('paddingRight', pad); conta('dd-striscia'); }
for (const id of D.layer) { const n = await get(id); if (!n) continue;
  fillCap(n, V['mod-drilldown-menu/layer-width'], 440); conta('dd-colonna'); }
for (const id of D.insetTela) { const n = await get(id); if (!n) continue;
  const b = n.boundVariables && n.boundVariables.paddingLeft;
  if (b) { n.setBoundVariable('paddingLeft', null); n.paddingLeft = 0; conta('dd-istanza-pad'); } }
// 7. card-icon nei caroselli: il tetto è quello della card (378), non una larghezza di slide
for (const id of D.cardmax) { const n = await get(id); if (!n) continue;
  n.setBoundVariable('maxWidth', V['comp-card-icon/max-width']); conta('cardmax'); }
// 8. campi del form: via il pavimento a due colonne (il kit non ha min-width)
for (const id of D.floor2) { const n = await get(id); if (!n) continue;
  try { n.setBoundVariable('minWidth', null); n.minWidth = null; conta('floor2'); } catch (e) { log.err.push('floor2 ' + id + ': ' + e.message.slice(0, 60)); } }
// 9. accordion dei template: FILL della colonna
for (const id of D.acc8) { const n = await get(id); if (!n) continue;
  try { n.setBoundVariable('width', null); n.layoutSizingHorizontal = 'FILL'; conta('acc8'); } catch (e) { log.err.push('acc8 ' + id + ': ' + e.message.slice(0, 60)); } }
// 10. intro fotografica: le varianti lg non appuntano lg (servono anche xl e xxl)
const s = await get('4345:178879');
if (s && s.name === '.atom-intro-photo-element') {
  for (const v of s.children) if (/breakpoint=lg/.test(v.name) && (v.explicitVariableModes || {})[R]) { v.clearExplicitVariableModeForCollection(col); conta('pin-lg-tolti'); }
} else log.note.push('set intro non trovato');
return log;
