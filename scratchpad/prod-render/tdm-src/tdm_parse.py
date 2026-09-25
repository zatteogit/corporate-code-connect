# Estrae le sezioni di prosa di «Trend di mercato» dall'HTML di produzione -> tdm-data.json
# blocchi: {'t':'p','runs':[[testo,grassetto,link],...]} · {'t':'h4','text':...} · {'t':'ul','items':[runs,...]}
import re, json, html
s = open('scratchpad/prod-render/tdm-src/page.html', encoding='utf-8').read()
def runs(inner):
    out = []
    for tok in re.split(r'(<strong>.*?</strong>|<b>.*?</b>|<a [^>]*>.*?</a>)', inner, flags=re.S):
        if not tok: continue
        b = tok.startswith('<strong>') or tok.startswith('<b>'); l = tok.startswith('<a ')
        t = html.unescape(re.sub(r'<br\s*/?>', ' ', re.sub(r'<(?!br)[^>]+>', '', tok)))
        t = re.sub(r'[ \t\n\r]+', ' ', t)
        if t: out.append([t, b, l])
    return out
secs = []
for m in re.finditer(r'<section class="section section-context"[^>]*>|<section class=section [^>]*>|<section class="section"[^>]*>', s):
    start = m.end(); end = s.find('</section>', start); body = s[start:end]
    h = re.search(r'<h2 class="heading fw-medium">(.*?)</h2>', body, re.S)
    c = re.search(r'<div class=content>(.*)', body, re.S)
    if not h or not c: continue
    blocks = []
    for b in re.finditer(r'<(p|h4|ul)[^>]*>(.*?)</\1>', c.group(1), re.S):
        tag, inner = b.groups()
        if tag == 'ul':
            blocks.append({'t': 'ul', 'items': [runs(li) for li in re.findall(r'<li[^>]*>(.*?)</li>', inner, re.S)]})
        elif tag == 'h4':
            blocks.append({'t': 'h4', 'text': html.unescape(re.sub(r'<[^>]+>', '', inner)).strip()})
        else:
            r = runs(inner)
            if r and ''.join(x[0] for x in r).strip(): blocks.append({'t': 'p', 'runs': r})
            else: blocks.append({'t': 'p-vuoto'})
    secs.append({'title': html.unescape(h.group(1)).strip(), 'blocks': blocks})
json.dump(secs, open('scratchpad/prod-render/tdm-src/tdm-data.json', 'w'), ensure_ascii=False, indent=1)
for x in secs: print(x['title'], [b['t'] for b in x['blocks']])
