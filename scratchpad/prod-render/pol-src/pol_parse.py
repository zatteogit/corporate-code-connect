# «Progetto Polis»: prose, card, card-icona, immagini -> pol-data.json
import re, json, html
s = open('scratchpad/prod-render/pol-src/page.html', encoding='utf-8').read()
def clean(t): return re.sub(r'[ \t\n\r]+', ' ', html.unescape(t))
def txt(t): return clean(re.sub(r'<[^>]+>', '', t)).strip()
def runs(inner):
    out = []
    for tok in re.split(r'(<strong>.*?</strong>|<b>.*?</b>|<a [^>]*>.*?</a>|<br\s*/?>)', inner, flags=re.S):
        if not tok: continue
        if re.match(r'<br', tok): out.append([' ', False, False]); continue
        b = tok.startswith('<strong>') or tok.startswith('<b>'); l = tok.startswith('<a ')
        t = clean(re.sub(r'<[^>]+>', '', tok))
        if t: out.append([t, b, l])
    return out
secs = re.findall(r'(<section[^>]*>.*?</section>)', s, re.S)
D = {}
def prose(sec):
    h = re.search(r'<h2 class="heading[^"]*">(.*?)</h2>', sec, re.S)
    c = re.search(r'<div class=content>(.*)', sec, re.S)
    blocks = []
    for b in re.finditer(r'<(p|h3|h4|ul)([^>]*)>(.*?)</\1>', c.group(1), re.S):
        tag, attrs, inner = b.groups()
        if tag == 'ul': blocks.append({'t': 'ul', 'items': [runs(li) for li in re.findall(r'<li[^>]*>(.*?)</li>', inner, re.S)]})
        elif tag in ('h3', 'h4'): blocks.append({'t': tag, 'text': txt(inner)})
        else:
            r = runs(inner)
            if r and ''.join(x[0] for x in r).strip(): blocks.append({'t': 'p', 'cls': '', 'runs': r})
    return {'title': txt(h.group(1)) if h else '', 'blocks': blocks}
def cards(sec):
    out = []
    for c in re.split(r'<div class="card[ "]', sec)[1:]:
        im = re.search(r'<img[^>]*src=([^ >]+)', c)
        t = re.search(r'card-title[^>]*>(.*?)</h[2-5]>', c, re.S)
        x = re.search(r'card-text[^>]*>(.*?)</(?:p|div|span)>', c, re.S) or re.search(r'<p[^>]*>(.*?)</p>', c, re.S)
        cap = re.search(r'class="?caption[^>]*>(.*?)</', c, re.S)
        btn = re.search(r'class="btn[^"]*"[^>]*>.*?<span[^>]*>([^<]+)</span>', c, re.S) or re.search(r'class="btn[^"]*"[^>]*>(.*?)</a>', c, re.S)
        out.append({'img': im.group(1).strip('"') if im else None, 'title': txt(t.group(1)) if t else '', 'text': txt(x.group(1)) if x else '', 'caption': txt(cap.group(1)) if cap else '', 'btn': txt(btn.group(1)) if btn else ''})
    return out
D['intro_img'] = sorted(set(re.findall(r'https://www\.media\.poste\.it/[^ "]*module[^ "]*@2x', secs[4])))
D['p1'] = prose(secs[5]); D['c1'] = cards(secs[6]); D['h1'] = txt(re.search(r'<h2[^>]*>(.*?)</h2>', secs[7], re.S).group(1)); D['i1'] = cards(secs[7])
D['p2'] = prose(secs[8]); D['h2'] = txt(re.search(r'<h2[^>]*>(.*?)</h2>', secs[9], re.S).group(1)) if re.search(r'<h2', secs[9]) else ''; D['i2'] = cards(secs[9])
D['p3'] = prose(secs[10]); D['p3img'] = re.findall(r'<img[^>]*src=([^ >]+)', secs[10])
D['h3'] = txt(re.search(r'<h2[^>]*>(.*?)</h2>', secs[11], re.S).group(1)); D['c3'] = cards(secs[11])
D['btns'] = [txt(b) for b in re.findall(r'class="btn btn-sm btn-secondary[^"]*"[^>]*>(.*?)</a>', s, re.S)]
json.dump(D, open('scratchpad/prod-render/pol-src/pol-data.json', 'w'), ensure_ascii=False, indent=1)
print(D['intro_img'][:3]); print('P1', [b['t'] for b in D['p1']['blocks']], D['p1']['title'])
for k in ['c1', 'i1', 'i2', 'c3']: print(k, [(c['title'][:25], c['text'][:25], c['caption'][:20], (c['img'] or '')[-40:], c['btn']) for c in D[k]])
print('H', D['h1'], '|', D['h2'], '|', D['h3']); print('P2', D['p2']['title'], [b['t'] for b in D['p2']['blocks']]); print('P3', D['p3']['title'], [b['t'] for b in D['p3']['blocks']], D['p3img']); print(D['btns'])
