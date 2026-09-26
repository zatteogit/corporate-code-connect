import os,json,urllib.request,sys,collections
t=os.environ['FIGMA_TOKEN']; F='QWgXy1MfSjIrA8SHMT6Snk'
def get(u):
    r=urllib.request.Request('https://api.figma.com/v1/'+u,headers={'X-Figma-Token':t})
    return json.load(urllib.request.urlopen(r,timeout=600))
V=get(f'files/{F}/variables/local')['meta']
theme=[c for c in V['variableCollections'].values() if c['name']=='Theme'][0]
tid=set(theme['variableIds']); import json as J; MOVED=set(J.load(open('scratchpad/tema/mappa.json'))); name={i:V['variables'][i]['name'] for i in V['variables']}
json.dump({i:name[i] for i in tid},open('scratchpad/tema/theme-ids.json','w'),indent=0)
pages=[p['id'] for p in get(f'files/{F}?depth=1')['document']['children'] if p['name']!='Pages' and not p['name'].startswith('---')]
pg=get(f'files/{F}/nodes?ids=17348:2023&depth=1')['nodes']['17348:2023']['document']
targets=[(p,None) for p in pages]+[(c['id'],'Pages') for c in pg['children']]
use=collections.defaultdict(lambda:collections.Counter())
loc=collections.defaultdict(list)
def walk(n,page,inComp,top=None):
    ic = inComp or n['type'] in ('COMPONENT','COMPONENT_SET')
    refs=[]
    bv=n.get('boundVariables',{})
    def rec(k,v):
        if isinstance(v,dict):
            if v.get('id') in tid: refs.append((k,v['id']))
            else:
                for kk,vv in v.items(): rec(k+'.'+kk,vv)
        elif isinstance(v,list):
            for vv in v: rec(k,vv)
    for k,v in bv.items(): rec(k,v)
    for eff in n.get('effects',[]) or []:
        rec('effects',eff.get('boundVariables') or {})
    for key in ('fills','strokes'):
        for p in n.get(key,[]) or []:
            a=(p.get('boundVariables') or {}).get('color')
            if a and a.get('id') in tid: refs.append((key,a['id']))
    for k,vid in refs:
        use[vid][('main' if ic else 'inst' if ';' in n['id'] else 'local')+'@'+page]+=1
        loc[vid].append([n['id'],page,k,ic,top])
    for c in n.get('children',[]): walk(c,page,ic,top or (c['id'] if n['type'] in ('SECTION','CANVAS') else None))
for tgt,kind in targets:
    f=f'scratchpad/tema/rest/{tgt.replace(":","-")}.json'
    if not os.path.exists(f):
        d=get(f'files/{F}/nodes?ids={tgt}'); json.dump(d,open(f,'w'))
    d=json.load(open(f))
    for nid,nd in d['nodes'].items():
        walk(nd['document'], kind or nd['document']['name'], False)
    print(tgt,'ok',file=sys.stderr)
json.dump({name[k]:dict(v) for k,v in use.items()},open('scratchpad/tema/uso.json','w'),indent=1)
json.dump({name[k]:v for k,v in loc.items()},open('scratchpad/tema/luoghi.json','w'))
al=collections.defaultdict(list)
for i,v in V['variables'].items():
    for m,val in v['valuesByMode'].items():
        def r2(x):
            if isinstance(x,dict):
                if x.get('type')=='VARIABLE_ALIAS' and x.get('id') in tid: al[name[x['id']]].append(v['name'])
                else:
                    for y in x.values(): r2(y)
        r2(val)
json.dump({k:sorted(set(v)) for k,v in al.items()},open('scratchpad/tema/alias.json','w'),indent=1)
print(len(use),'variabili usate su',len(tid))
