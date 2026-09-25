// Converte le fasce a carosello dei telai di produzione nel carosello 01 del kit (card reattive).
// Quattro fasi, ognuna da incollare in una chiamata use_figma a sé (le istanze mutate rigenerano gli id):
// sostituire __T__ con [[prefisso sezione, [prefissi fascia]], …], __SPV__ con {375:1,744:1,834:2,1024:3,1280:3,1920:3}
// (profilo 1·2·3·3), __WV__ con l'id della variabile di larghezza della slide (track-full/1-2-3-3).
// Per 03a · 05b · 06 si cambia la fascia sorgente e il profilo; nel 06 da lg lo slot contiene righe da 3.
// ⚠ Il titolo va copiato dal TEXT, non dalla proprietà `section-title` (in produzione era spesso un override del
// nodo); un'intestazione nascosta in produzione resta spenta, e il modulo prende allora `gap-heading` in cima.
// ⚠ Le card nascoste nella fascia di produzione possono essere residui di un clone: contarle contro la sonda.

// ===== Fase A: clona «03 carosello 01» di index @W dopo ogni fascia bersaglio =====
const page = await figma.getNodeByIdAsync('17348:2023'); await figma.setCurrentPageAsync(page);
const T=__T__; // [[prefisso sezione, [prefissi fascia]]]
const KIT={375:'17505:9622',744:'17505:9766',834:'17505:9910',1024:'17505:10079',1280:'17505:10247',1920:'17505:10427'};
const src={}; for(const [w,id] of Object.entries(KIT)){ const f=await figma.getNodeByIdAsync(id); src[w]=f.children.find(c=>c.name==='main').children.find(c=>c.name==='03 carosello 01'); }
const out=[];
for(const [sp,bands] of T){ const sec=page.children.find(s=>s.name.startsWith(sp)&&s.name.endsWith('- Produzione'));
 for(const f of sec.children){ const W=Math.round(f.width); const m=f.children.find(c=>c.name==='main');
  for(const bp of bands){ const i=m.children.findIndex(c=>c.name.startsWith(bp)); if(i<0){ out.push('MANCA '+sp+W+bp); continue; }
   const b=m.children[i]; const next=m.children[i+1];
   const num=b.name.slice(0,2); const rest=(b.name.split(' — ')[1]||'');
   const nome=num+' carosello 01'+(rest?' — '+rest:'');
   if(next&&next.name===nome){ out.push('già '+W+' '+nome); continue; }
   const c=src[W].clone(); m.insertChild(i+1,c); c.name=nome; out.push(W+' '+nome+' '+c.id); } } }
return out.join('\n');

// ===== Fase B1: intestazione e controlli (blocco di Swiper quando card ≤ slidesPerView) =====
const page = await figma.getNodeByIdAsync('17348:2023'); await figma.setCurrentPageAsync(page);
figma.skipInvisibleInstanceChildren=false;
const T=__T__; const SPV=__SPV__;
const out=[];
for(const [sp,bands] of T){ const sec=page.children.find(s=>s.name.startsWith(sp)&&s.name.endsWith('- Produzione'));
 for(const f of sec.children){ const W=Math.round(f.width); const m=f.children.find(c=>c.name==='main'); const spv=SPV[W];
  for(const bp of bands){ const i=m.children.findIndex(c=>c.name.startsWith(bp)); if(i<0){out.push('MANCA '+W+bp);continue;} const b=m.children[i], nbId=m.children[i+1].id;
   if(!/^\d\d carosello 0/.test(m.children[i+1].name)){out.push('SALTO '+W+bp);continue;}
   const n=b.findAll(x=>x.type==='INSTANCE'&&/comp-card/.test(x.name)&&!/comp-card/.test(x.parent.name)).length;
   const ph=b.children[0].name==='comp-intestazione-fascia'?b.children[0]:null; const locked=n<=spv;
   const MOD=async()=>(await figma.getNodeByIdAsync(nbId)).children[0];
   if(ph){ const p={}; for(const [k,v] of Object.entries(ph.componentProperties)) p[k]=v.value; const h=(await MOD()).findOne(x=>x.name==='comp-intestazione-fascia'); h.setProperties(p); }
   else { (await MOD()).children[0].children[0].visible=false; }
   if(locked){ (await MOD()).children[1].visible=false; }
   else { const c=(await MOD()).findOne(x=>x.name==='.atom-card-carousel-controls'); const K=Object.keys(c.componentProperties); const p={}; p[K.find(k=>k.startsWith('has-CTA'))]=false; p[K.find(k=>k.startsWith('show-dots'))]=true; p[K.find(k=>k.startsWith('has-carousel-controls'))]=true; c.setProperties(p);
     const d=(await MOD()).findOne(x=>x.name==='.atom-dots'); d.setProperties({of:String(Math.max(2,Math.min(6,n-spv+1)))}); }
   out.push(W+' '+m.children[i+1].name+' n'+n+' spv'+spv+(locked?' BLOCCATO':'')+(ph?' H':' noH')); } } }
return out.join('\n');

// ===== Fase B2: card nello slot, larghezza legata, ritmo verticale =====
const page = await figma.getNodeByIdAsync('17348:2023'); await figma.setCurrentPageAsync(page);
figma.skipInvisibleInstanceChildren=false;
const T=__T__; const SPV=__SPV__; const WV=await figma.variables.getVariableByIdAsync('__WV__');
const vGap='VariableID:17498:6304', vBT=await figma.variables.getVariableByIdAsync('VariableID:17949:39');
const out=[];
for(const [sp,bands] of T){ const sec=page.children.find(s=>s.name.startsWith(sp)&&s.name.endsWith('- Produzione'));
 for(const f of sec.children){ const W=Math.round(f.width); const m=f.children.find(c=>c.name==='main'); const spv=SPV[W];
  for(const bp of bands){ const i=m.children.findIndex(c=>c.name.startsWith(bp)); const b=m.children[i], nb=m.children[i+1];
   if(!nb||!/^\d\d carosello 0/.test(nb.name)){ out.push('SALTO '+W+bp); continue; }
   const cards=b.findAll(x=>x.type==='INSTANCE'&&/comp-card/.test(x.name)&&!/comp-card/.test(x.parent.name));
   const n=cards.length, shown=Math.min(n,spv), locked=n<=spv;
   const slot=nb.children[0].findOne(x=>x.type==='SLOT'&&x.name==='cards');
   if(slot.children.some(c=>cards.includes(c))){ out.push('già '+W+' '+nb.name); continue; }
   for(const c of [...slot.children]) c.remove();
   for(const c of cards.slice(0,shown)){ slot.appendChild(c); c.visible=true; c.layoutSizingVertical='HUG'; c.layoutSizingHorizontal='FIXED'; c.setBoundVariable('width',WV); }
   // ritmo
   const hf=b.children[0].name==='comp-intestazione-fascia'; const bv=b.boundVariables||{};
   let ptNote;
   if(hf){ if(bv.paddingTop&&bv.paddingTop.id===vGap){ nb.setBoundVariable('paddingTop',vBT); ptNote='gap→BT'; } else { nb.setBoundVariable('paddingTop',null); nb.paddingTop=Math.max(0,b.paddingTop-24); ptNote='raw '+b.paddingTop+'→'+nb.paddingTop; } }
   else { if(bv.paddingTop){ nb.setBoundVariable('paddingTop',await figma.variables.getVariableByIdAsync(bv.paddingTop.id)); ptNote='copia bind'; } else { nb.setBoundVariable('paddingTop',null); nb.paddingTop=b.paddingTop; ptNote='copia '+b.paddingTop; } }
   if(bv.paddingBottom){ nb.setBoundVariable('paddingBottom',await figma.variables.getVariableByIdAsync(bv.paddingBottom.id)); } else { nb.setBoundVariable('paddingBottom',null); nb.paddingBottom=b.paddingBottom; }
   if(locked) nb.children[0].paddingBottom=24;
   slot.counterAxisAlignItems="MIN";
   out.push(W+" "+nb.name+" "+shown+'/'+n+' pt:'+ptNote+' pb:'+nb.paddingBottom); } } }
return out.join('\n');

// ===== Fase B3: toglie la fascia di produzione =====
const page = await figma.getNodeByIdAsync('17348:2023'); await figma.setCurrentPageAsync(page);
const T=__T__;
const out=[];
for(const [sp,bands] of T){ const sec=page.children.find(s=>s.name.startsWith(sp)&&s.name.endsWith('- Produzione'));
 for(const f of sec.children){ const W=Math.round(f.width); const m=f.children.find(c=>c.name==='main');
  for(const bp of bands){ const i=m.children.findIndex(c=>c.name.startsWith(bp)); if(i<0) continue; const b=m.children[i], nb=m.children[i+1];
   if(!/^\d\d carosello 0/.test(nb.name)) { out.push('NO '+W+bp); continue; }
   const oh=b.height; b.remove(); out.push(W+' '+nb.name.slice(0,30)+' '+Math.round(oh)+'→'+Math.round(nb.height)); } } }
return out.join('\n');
