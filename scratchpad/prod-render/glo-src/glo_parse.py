import re, json, html
from html.parser import HTMLParser
s=open(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 'glo.html',encoding='utf-8').read()
i=s.find('tab-pane fade show active'); j=s.find('tab-pane fade"',i+10); seg=s[i:j]
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.entries=[]; s.stack=[]; s.cur=None; s.block=None; s.run_bold=0; s.in_a=None; s.icon=None; s.in_h2=False; s.in_label=False; s.in_li=False
    def handle_starttag(s,tag,attrs):
        a=dict(attrs); cls=a.get('class','') or ''
        if tag=='div' and cls=='col-12': s.cur={'title':'','blocks':[]}; s.entries.append(s.cur)
        elif tag=='h2': s.in_h2=True
        elif tag=='p' and s.cur is not None: s.block={'t':'p','runs':[]}; s.cur['blocks'].append(s.block)
        elif tag=='ul' and s.cur is not None: s.block={'t':'ul','items':[]}; s.cur['blocks'].append(s.block)
        elif tag=='li' and s.block and s.block['t']=='ul': s.block['items'].append([]); s.in_li=True
        elif tag=='div' and 'card-wrap' in cls and 'd-flex' in cls: s.block={'t':'rel','label':'','links':[]}; s.cur['blocks'].append(s.block)
        elif tag=='div' and 'card-text' in cls: s.in_label=True
        elif tag in ('strong','b'): s.run_bold+=1
        elif tag=='a':
            if s.block and s.block['t']=='rel' and 'btn' in cls: s.in_a={'text':'','icon':None}; s.block['links'].append(s.in_a)
            else: s.in_a='inline'
        elif tag=='use' and isinstance(s.in_a,dict):
            h=a.get('href') or a.get('xlink:href') or ''; s.in_a['icon']=h.split('#')[-1]
        elif tag=='br' and s.block and s.block['t']=='p': s.block['runs'].append([' ',0,0])
    def handle_endtag(s,tag):
        if tag=='h2': s.in_h2=False
        elif tag in ('strong','b'): s.run_bold-=1
        elif tag=='a': s.in_a=None
        elif tag=='div' and s.in_label: s.in_label=False
        elif tag=='li': s.in_li=False
        elif tag in ('p','ul'): s.block=None if tag=='p' else s.block
    def handle_data(s,d):
        if s.cur is None: return
        if s.in_h2: s.cur['title']+=d; return
        if isinstance(s.in_a,dict): s.in_a['text']+=d; return
        if s.in_label and s.block and s.block['t']=='rel': s.block['label']+=d; return
        if s.block and s.block['t']=='p': s.block['runs'].append([d, 1 if s.run_bold>0 else 0, 1 if s.in_a=='inline' else 0]); return
        if s.block and s.block['t']=='ul' and s.in_li: s.block['items'][-1].append([d, 1 if s.run_bold>0 else 0, 1 if s.in_a=='inline' else 0]); return
p=P(); p.feed(seg)
E=[]
for e in p.entries:
    e['title']=e['title'].strip()
    bl=[]
    for b in e['blocks']:
        if b['t']=='p':
            txt=''.join(r[0] for r in b['runs']).strip()
            if not txt and not any(r[0]==' ' for r in b['runs']): 
                bl.append({'t':'p','runs':[[ ' ',0,0]]}); continue
            bl.append(b)
        elif b['t']=='ul': bl.append({'t':'ul','items':[[r for r in it if r[0].strip() or r[0]==' '] for it in b['items']]})
        else: bl.append({'t':'rel','label':b['label'].strip(),'links':[{'text':l['text'].strip(),'icon':l['icon']} for l in b['links']]})
    e['blocks']=bl; E.append(e)
json.dump(E,open('glo-data.json','w'),ensure_ascii=False,indent=0)
print(len(E))
from collections import Counter
print(Counter(b['t'] for e in E for b in e['blocks']))
print(Counter(l['icon'] for e in E for b in e['blocks'] if b['t']=='rel' for l in b['links']))
for e in E[:3]: print(json.dumps(e,ensure_ascii=False)[:600])
print([ (e['title'],[b['t'] for b in e['blocks']]) for e in E if any(b['t']=='ul' for b in e['blocks'])])
