// Scioglimento dei HUG congelati nei telai di Pages (use_figma). Definire in testa: const SIDS = ['<id section>', ...]
// Rifà il giro FIXED → HUG dove l'altezza o la larghezza non tornano coi figli. Poi passare rastrello.js.
// ⚠ Anche le WRAP in HUG orizzontale: una WRAP che abbraccia i figli non va mai a capo, quindi la larghezza attesa è la
// somma. Escluderle lasciava lo slot `tag` delle card largo 43 con dentro una pillola da 129 (26/09): la riga `meta`
// credeva di stare su una linea e a 360 non andava a capo come il kit (+24 su `comunicati`).
const OUT=[]; for (const SECTION_ID of SIDS) { const sec = await figma.getNodeByIdAsync(SECTION_ID);
figma.skipInvisibleInstanceChildren = true;
const res = [sec.name];
function expected(n) {
  const kids = n.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
  if (!kids.length) return null;
  const st = n.strokesIncludedInLayout && n.strokes && n.strokes.some(p=>p.visible!==false) ? ((n.strokeTopWeight||0) + (n.strokeBottomWeight||0)) : 0;
  const pad = n.paddingTop + n.paddingBottom + st;
  if (n.layoutMode === 'VERTICAL') { if (n.layoutWrap === 'WRAP') return null; const gap = n.primaryAxisAlignItems === 'SPACE_BETWEEN' ? 0 : n.itemSpacing; return pad + kids.reduce((s, c) => s + c.height, 0) + gap * (kids.length - 1); }
  if (n.layoutMode === 'HORIZONTAL') { if (n.layoutWrap === 'WRAP') return null; return pad + Math.max(...kids.map(c => c.height)); }
  return null;
}
for (const fr of sec.children) {
  const h0 = fr.height; let cnt = 0; const post = [];
  (function walk(n) { if ('children' in n) for (const c of n.children) if (c.visible) walk(c); post.push(n); })(fr);
  for (const n of post) {
    if (n === fr) continue;
    if (!('layoutMode' in n) || n.layoutMode === 'NONE' || n.layoutMode === 'GRID') continue;
    let touched = false;
    if (n.layoutSizingHorizontal === 'HUG' && n.layoutMode==='HORIZONTAL') { const kids = n.children.filter(c=>c.visible && c.layoutPositioning!=='ABSOLUTE'); if (kids.length) { const w = n.paddingLeft+n.paddingRight+kids.reduce((s,c)=>s+c.width,0)+(n.primaryAxisAlignItems==='SPACE_BETWEEN'?0:n.itemSpacing*(kids.length-1)); if (Math.abs(n.width - Math.max(w, n.minWidth||0))>0.6) { try { n.layoutSizingHorizontal='FIXED'; n.layoutSizingHorizontal='HUG'; touched = true; } catch(e){} } } }
    if (n.layoutSizingVertical === 'HUG') { const e = expected(n); if (e !== null && Math.abs(n.height - Math.max(e, n.minHeight||0)) > 0.6) { try { n.layoutSizingVertical='FIXED'; n.layoutSizingVertical='HUG'; touched = true; } catch(e){} } }
    if (touched) cnt++;
  }
  if (cnt || Math.abs(h0-fr.height)>0.5) res.push([fr.name, Math.round(h0*100)/100, Math.round(fr.height*100)/100, cnt]);
}
OUT.push(res); }
return OUT;
