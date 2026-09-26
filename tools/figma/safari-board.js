// Barre di Safari sulle board xs (use_figma). Nato il 26/09 (CODA 4.376, decisione dell'utente in 4.375).
// PAGINE: board di pagina a 414 (kit, produzione, Menu - Esempi): paddingTop 62 per la status bar, che sposta la pagina
// come sul telefono; status bar assoluta in cima e barra degli indirizzi assoluta alla piega (896 − 86 = 810), le due
// fisse allo scroll (numberOfFixedChildren conta gli ultimi figli). Il collaudo delle altezze sottrae il paddingTop.
// PROTO: schermate del prototipo mobile: status bar a tutta larghezza, altezza 896, barra degli indirizzi in fondo.
// Ripetibile: salta ciò che è già a posto.
// ⚠ Dal 26/09 sera (CODA 4.398, decisione dell'utente) la barra degli indirizzi NON si mette più nelle schermate: il
// componente `.utility-safari-toolbar-bottom-iphone` resta in libreria e lo script mette solo la status bar, unica
// figlia fissa (overlay del drilldown compreso su `menu @414`: lì i fissi sono 2).
// ⚠ Fuori da PAGINE le board tagliate alla finestra (menu @414): lì la board va a 896 (lo schermo), e l'overlay
// assoluto del drilldown va spostato sotto l'header (y + 62), perché un figlio ABSOLUTE non segue il paddingTop.
// ⚠ Le schermate del prototipo avevano un minHeight 900 crudo (tela vecchia): va tolto prima del resize a 896.
const PAGINE = __PAGINE__, PROTO = __PROTO__;
const SB = await figma.getNodeByIdAsync('2261:11435');
const H = 896, SBH = 62;
const log = { pagine: 0, proto: 0, saltate: [] };
function metti(frame, comp, y, h) {
  const i = comp.createInstance(); frame.appendChild(i);
  i.layoutPositioning = 'ABSOLUTE'; i.x = 0; i.y = y; i.resize(frame.width, h);
  i.constraints = { horizontal: 'STRETCH', vertical: 'MIN' };
  return i;
}
for (const id of PAGINE) {
  const b = await figma.getNodeByIdAsync(id);
  if (!b) { log.saltate.push(id + ' assente'); continue; }
  if (b.paddingTop) { log.saltate.push(b.name + ' paddingTop ' + b.paddingTop); continue; }
  b.paddingTop = SBH;
  metti(b, SB, 0, SBH);
  b.numberOfFixedChildren = 1;
  log.pagine++;
}
for (const id of PROTO) {
  const f = await figma.getNodeByIdAsync(id);
  if (!f) { log.saltate.push(id + ' assente'); continue; }
  const s = f.children.find(c => c.name === 'utility-safari-navigation-bar-iphone');
  if (s) { s.resize(f.width, SBH); s.constraints = { horizontal: 'STRETCH', vertical: 'MIN' }; }
  if (Math.round(f.height) !== H) f.resize(f.width, H);
  log.proto++;
}
return log;
