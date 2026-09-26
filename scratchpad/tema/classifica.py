import json
ids=json.load(open('scratchpad/tema/theme-ids.json')); uso=json.load(open('scratchpad/tema/uso.json')); al=json.load(open('scratchpad/tema/alias.json'))
KEEP={
 'base-text/default':'.content #46474A → #FFF','base-text/darker':'h1–h6 #1A1C1E → #FFF','base-text/lighter':'.caption → #E2E2E6',
 'base-text/primary':'.heading #03338F → #FFF','body/background/default':'--bs-body-bg → scuro (Bootstrap)',
 'atom-breadcrumbs/link':'.breadcrumb li a → #FFF','atom-breadcrumbs/darker':'.breadcrumb li.active span → #FFF',
 'atom-button/border/default':'.btn-secondary border → #FFF','atom-button/border/primary':'.btn-primary border → #FFF',
 'atom-button/border/hover':'hover in scuro (eccezione di library 4.183)','atom-button/icon/primary':'.btn svg #03338F → #FFF',
 'atom-button/icon/hover':'hover in scuro (eccezione 4.183)','atom-button/icon/inverted':'.btn-primary svg → #03338F',
 'atom-button/surface/primary':'.btn-primary bg → #FFF','atom-dot/active':'.swiper-pagination-bullet-active → #FFF',
 'atom-dot/default':'.swiper-pagination-bullet → #FFF 60 %','atom-icon/default':'span.icon #03338F → #FFF',
 'atom-icon/lighter':'.breadcrumb span.icon svg → #FFF','atom-label/primary':'.btn label #03338F → #FFF',
 'atom-label/default':'.accordion-header #1A1C1E → #FFF','atom-label/lighter':'.card-date/.card-category → #E2E2E6',
 'atom-label/hover':'hover in scuro (eccezione 4.183)','atom-label/inverted':'.btn-primary label → #03338F',
 'atom-separator/default':'.border #E2E2E6 → #495057','atom-textblock-element/border/evidence':'.content-evidence border → #FFF',
 'comp-card/icon/primary':'span.icon #03338F → #FFF','comp-intestazione/default':'h* → #FFF','comp-intestazione/lighter':'.caption → #E2E2E6',
 'comp-intestazione/primary':'.heading → #FFF','comp-card/text/default':'.card-text (eccezione 4.203)','comp-card/text/darker':'.card-title h* → #FFF',
 'comp-card/text/lighter':'.card-date → #E2E2E6','comp-card/text/primary':'.card-icon h2 → #FFF',
 'comp-intro/text/default':'.heading → #FFF','comp-intro/text/lighter':'.content → #FFF','comp-intro/text/primary':'.heading → #FFF',
 'comp-intro/abstract/text':'.content → #FFF','mod-visual/overlay':'data-pi-overlay accoppiato a data-bs-theme',
}
SEM={'base-text/inverted','base-text/link','body/background/default-transparent','body/background/alt','body/background/alt-2','body/background/neutral'}
righe=[]
for vid,n in sorted(ids.items(),key=lambda x:x[1]):
    u=uso.get(n,{}); tot=sum(u.values())+len(al.get(n,[]))
    dest='Theme' if n in KEEP else ('Semantic' if n in SEM else 'Component')
    if dest!='Theme' and tot==0: dest='ELIMINA'
    righe.append((n,vid,dest,tot,KEEP.get(n,'')))
json.dump(righe,open('scratchpad/tema/classifica.json','w'),indent=0)
import collections
c=collections.Counter(r[2] for r in righe); print(c)
for r in righe:
    if r[2] in('ELIMINA',) or (r[2]=='Theme' and r[3]==0): print(r[2],r[0],r[3])
