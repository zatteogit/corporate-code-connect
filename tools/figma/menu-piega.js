// La pagina «sotto» il menu del prototipo (in use_figma). Nato il 26/09.
//
// Nel prototipo il menu si apre sopra la Home: a menu aperto la pagina si vede solo nella striscia a destra dei livelli
// (sotto il velo) e, nel pannello «I nostri siti», a destra dei suoi 548. Non serve la pagina intera: serve la Home di
// produzione **tagliata alla piega** della schermata. Si prende da Pages («Home - Produzione», già collaudata contro il
// sito) e si fa un componente di servizio per tela, col modo di Responsive appuntato come il telaio d'origine:
//   .proto-home-fold @1280 — le prime due fasce di `home @1280`, alto 804 (912 − i 108 dell'header)
//   .proto-home-fold @375  — le prime due fasce di `home @375`, alto 726 (900 − i 174 di barra Safari + header)
// Il punto `.` in testa lo tiene fuori dalla pubblicazione. Poi, in ogni schermata:
//   - desktop: l'istanza prende il posto del vecchio `bg` (uno scatto 1368×912), `ABSOLUTE` a (0, 108);
//   - Home desktop e mobile: l'istanza prende il posto dei contenuti vecchi (intro, area-contenuti, footer), in flusso;
//   - mobile a menu aperto: niente, il drilldown copre tutta la tela come in produzione.
// Ripetibile: se il componente c'è già lo riusa, e tocca solo le schermate che hanno ancora un `bg` o i contenuti vecchi.
const RESP = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:2018:2');
const PIEGHE = [
  { sez: '16251:122262', nome: '.proto-home-fold @1280', src: ['18041:25173', '18041:25174'], modo: '2018:4', W: 1280, H: 804, top: 108, home: '00 - Home page' },
  { sez: '16251:122263', nome: '.proto-home-fold @375', src: ['18087:27908', '18087:27909'], modo: '2018:0', W: 375, H: 726, top: 174, home: '00 - Home' },
];
const VECCHI = ['mod-intro-background', 'area-contenuti', 'area-footer', 'wrap'];
figma.skipInvisibleInstanceChildren = false;
const log = [];
for (const P of PIEGHE) {
  const sez = await figma.getNodeByIdAsync(P.sez);
  let c = sez.children.find(n => n.type === 'COMPONENT' && n.name === P.nome);
  if (!c) {
    c = figma.createComponent(); c.name = P.nome; sez.appendChild(c);
    c.layoutMode = 'VERTICAL'; c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'FIXED';
    c.resize(P.W, P.H); c.clipsContent = true; c.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
    c.setExplicitVariableModeForCollection(RESP, P.modo);
    for (const id of P.src) { const k = (await figma.getNodeByIdAsync(id)).clone(); c.appendChild(k); k.layoutSizingHorizontal = 'FILL'; }
    const destra = Math.max(...sez.children.filter(n => n.id !== c.id).map(n => n.x + n.width));
    c.x = destra + 200; c.y = 100;
    c.description = 'Servizio del prototipo del menu: la Home di produzione (Pages, «Home - Produzione») tagliata alla piega della schermata. Non si pubblica.';
    log.push('creato ' + P.nome);
  }
  for (const f of sez.children.filter(n => n.type === 'FRAME')) {
    const bg = f.children.find(n => n.name === 'bg' && n.type === 'RECTANGLE');
    if (bg) {
      const i = c.createInstance(); f.insertChild(f.children.findIndex(n => n.id === bg.id), i);
      i.layoutPositioning = 'ABSOLUTE'; i.x = 0; i.y = P.top; bg.remove(); log.push(f.name + ': bg → piega');
    } else if (f.name === P.home && f.children.some(n => VECCHI.includes(n.name))) {
      for (const n of f.children.filter(n => VECCHI.includes(n.name))) n.remove();
      const i = c.createInstance(); const top = f.children.findIndex(n => n.name === 'area-top');
      f.insertChild(top + 1, i); log.push(f.name + ': contenuti → piega');
    }
  }
}
return log;
