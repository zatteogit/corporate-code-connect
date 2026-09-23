# «La nostra storia»: prose, card degli articoli, tappe della timeline -> sto-data.json
import re, json, html
s = open('scratchpad/prod-render/sto-src/page.html', encoding='utf-8').read()
def clean(t): return re.sub(r'[ \t\n\r]+', ' ', html.unescape(t))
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
data = {'prose': [], 'cards': [], 'timeline': []}
for sec in secs:
    if 'timeline-tree' in sec:
        cap = re.search(r'<span class=caption>(.*?)</span>', sec)
        h = re.search(r'<h2[^>]*>(.*?)</h2>', sec, re.S)
        data['tl_head'] = [clean(cap.group(1)) if cap else '', clean(re.sub(r'<[^>]+>', '', h.group(1))).strip()]
        for li in re.findall(r'<li class=row>(.*?)</li>', sec, re.S):
            left = re.search(r'tl-left">\s*<div class="card', li) is not None
            y = re.search(r'<h3[^>]*>(.*?)</h3>', li, re.S)
            img = re.search(r'<img[^>]*src=([^ >]+)', li)
            ps = [clean(re.sub(r'<[^>]+>', '', p)).strip() for p in re.findall(r'<p[^>]*>(.*?)</p>', li, re.S)]
            data['timeline'].append({'year': clean(re.sub(r'<[^>]+>', '', y.group(1))).strip(), 'left': left, 'img': img.group(1).strip('"') if img else None, 'text': ' '.join(p for p in ps if p)})
        continue
    if 'swiper' in sec and 'card-title' in sec:
        for c in re.findall(r'<div class="card [^"]*">(.*?)</a></div></div></div></div>', sec, re.S):
            t = re.search(r'card-title[^>]*>(.*?)</h3>', c, re.S); x = re.search(r'card-text[^>]*>(.*?)</(?:p|div)>', c, re.S)
            im = re.search(r'<img[^>]*src=([^ >]+)', c)
            data['cards'].append({'title': clean(re.sub(r'<[^>]+>', '', t.group(1))).strip() if t else '', 'text': clean(re.sub(r'<[^>]+>', '', x.group(1))).strip() if x else '', 'img': im.group(1).strip('"') if im else None})
        continue
    h = re.search(r'<h2 class="heading fw-medium">(.*?)</h2>', sec, re.S)
    c = re.search(r'<div class=content>(.*)', sec, re.S)
    if not h or not c: continue
    blocks = []
    for b in re.finditer(r'<(p|h3|h4|ul)([^>]*)>(.*?)</\1>', c.group(1), re.S):
        tag, attrs, inner = b.groups()
        if tag == 'ul': blocks.append({'t': 'ul', 'items': [runs(li) for li in re.findall(r'<li[^>]*>(.*?)</li>', inner, re.S)]})
        elif tag in ('h3', 'h4'): blocks.append({'t': tag, 'text': clean(re.sub(r'<[^>]+>', '', inner)).strip()})
        else:
            r = runs(inner)
            if r: blocks.append({'t': 'p', 'cls': 'note' if 'note' in attrs else '', 'runs': r})
    data['prose'].append({'title': clean(re.sub(r'<[^>]+>', '', h.group(1))).strip(), 'blocks': blocks})
json.dump(data, open('scratchpad/prod-render/sto-src/sto-data.json', 'w'), ensure_ascii=False, indent=1)
for p in data['prose']: print(p['title'][:40], [b['t'] + (':' + str(len(b['items'])) if b['t'] == 'ul' else '') for b in p['blocks']])
for c in data['cards']: print('CARD', c['title'][:40], '|', c['text'][:40], '|', (c['img'] or '')[-50:])
print(data.get('tl_head'))
for t in data['timeline']: print('TL', t['year'], t['left'], t['text'][:40], (t['img'] or '')[-40:])
