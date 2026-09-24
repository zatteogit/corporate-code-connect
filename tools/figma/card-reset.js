// Riporta le card dei telai di produzione alla loro main (kit): padding, gap, dimensionamento verticale,
// stile di testo, righe massime. Confronta i binding, non i numeri (la main si risolve a xs).
// Da incollare in use_figma sostituendo __DRY__ (true = solo conteggio) e __PAGES__ (prefissi delle sezioni).
const page = await figma.getNodeByIdAsync('17348:2023'); await figma.setCurrentPageAsync(page);
figma.skipInvisibleInstanceChildren=false;
const DRY=__DRY__; const PAGES=__PAGES__;
const SETS=new Set(['comp-card-simple-reactive','comp-card-simple-text','comp-card-icon']);
const secs=page.children.filter(s=>s.name.endsWith('- Produzione') && PAGES.some(p=>s.name.startsWith(p)));
const FR=['paddingTop','paddingBottom','paddingLeft','paddingRight','itemSpacing','layoutSizingVertical','primaryAxisAlignItems','counterAxisAlignItems'];
const BINDABLE=new Set(['paddingTop','paddingBottom','paddingLeft','paddingRight','itemSpacing']);
const TX=['maxLines','textTruncation','textAutoResize'];
const stat={}; const bump=k=>stat[k]=(stat[k]||0)+1;
const fontsLoaded=new Set();
const lf=async fn=>{const k=JSON.stringify(fn); if(fontsLoaded.has(k))return; await figma.loadFontAsync(fn); fontsLoaded.add(k);};
const vcache={}; const V=async id=>vcache[id]||(vcache[id]=await figma.variables.getVariableByIdAsync(id));
async function walk(a,b,path,setName){
 if(a.type==='INSTANCE' && path>0) return;
 if(a.type==='FRAME'||a.type==='INSTANCE'||a.type==='COMPONENT'){
  for(const p of FR){ if(!(p in b)) continue;
   let av,bv; try{av=a[p];bv=b[p];}catch(e){continue;}
   const bb=BINDABLE.has(p)&&b.boundVariables&&b.boundVariables[p]; const ab=BINDABLE.has(p)&&a.boundVariables&&a.boundVariables[p];
   if(bb){ if(!ab||ab.id!==bb.id){ bump(setName+'|'+b.name+'|'+p+'|bind'); if(!DRY){ a.setBoundVariable(p,await V(bb.id)); } } continue; }
   if(ab){ bump(setName+'|'+b.name+'|'+p+'|unbind->'+bv); if(!DRY){ a.setBoundVariable(p,null); a[p]=bv; } continue; }
   if(av!==bv){ bump(setName+'|'+b.name+'|'+p+'|'+av+'->'+bv); if(!DRY){ try{ a[p]=bv; }catch(e){ bump('ERR|'+p+'|'+e.message.slice(0,40)); } } } }
 }
 if(a.type==='TEXT'){
  if(b.textStyleId && typeof a.textStyleId==='string' && a.textStyleId!==b.textStyleId){ bump(setName+'|'+b.name+'|textStyleId'); if(!DRY){ for(const fn of a.getRangeAllFontNames(0,a.characters.length)) await lf(fn); await a.setTextStyleIdAsync(b.textStyleId); } }
  else if(b.textStyleId && a.textStyleId===figma.mixed){ bump(setName+'|'+b.name+'|textStyleId-mixed'); if(!DRY){ for(const fn of a.getRangeAllFontNames(0,a.characters.length)) await lf(fn);
    let c=a.characters; if(c.startsWith('\u00a0\u2028')){ a.deleteCharacters(0,2); c=a.characters; bump('nbsp-line-removed'); }
    const k=c.indexOf('\u2028'); const segs=k>0?a.getStyledTextSegments(['fontSize','lineHeight','letterSpacing','fontName']).filter(g=>g.start>k):[];
    await a.setTextStyleIdAsync(b.textStyleId);
    for(const g of segs){ await lf(g.fontName); a.setRangeFontName(g.start,g.end,g.fontName); a.setRangeFontSize(g.start,g.end,g.fontSize); a.setRangeLineHeight(g.start,g.end,g.lineHeight); a.setRangeLetterSpacing(g.start,g.end,g.letterSpacing); } } }
  if(!DRY && typeof a.textStyleId==='string' && a.characters.startsWith('\u00a0\u2028')){ for(const fn of a.getRangeAllFontNames(0,a.characters.length)) await lf(fn); a.deleteCharacters(0,2); bump('nbsp-line-removed'); }
  for(const p of TX){ if(a[p]!==b[p]){ bump(setName+'|'+b.name+'|'+p+'|'+a[p]+'->'+b[p]); if(!DRY){ for(const fn of a.getRangeAllFontNames(0,a.characters.length)) await lf(fn); a[p]=b[p]; } } }
  if(b.name==='p' && JSON.stringify(a.fills)!==JSON.stringify(b.fills)){ bump(setName+'|p|fills'); if(!DRY) a.fills=JSON.parse(JSON.stringify(b.fills)); }
  return; }
 if(a.type==='INSTANCE' && path>0) return;
 if(!('children' in a)||!('children' in b)) return;
 if(a.children.length!==b.children.length){ bump('MISMATCH|'+setName+'|'+b.name); return; }
 for(let i=0;i<a.children.length;i++) await walk(a.children[i],b.children[i],path+1,setName);
}
let cards=0;
for(const s of secs) for(const fr of s.children){
 const all=fr.findAll(n=>n.type==='INSTANCE'&&/comp-card-(simple-reactive|simple-text|icon)|app-card/.test(n.name)); const ids=all.filter(n=>{let p=n.parent; while(p&&p!==fr){ if(p.type==='INSTANCE'&&/comp-card|app-card/.test(p.name)) return false; p=p.parent;} return true;}).map(n=>n.id);
 for(const id of ids){ const ins=await figma.getNodeByIdAsync(id); const mc=await ins.getMainComponentAsync(); if(!mc) continue; const set=mc.parent&&mc.parent.type==='COMPONENT_SET'?mc.parent.name:mc.name; if(!SETS.has(set)) continue;
  cards++; await walk(ins,mc,0,set); } }
return [cards,Object.entries(stat).sort().map(([k,v])=>k+' '+v).join('\n')];
