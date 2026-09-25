# Estrae abstract e paragrafi del comunicato dall'HTML di produzione -> cof-data.json
# ogni paragrafo: lista di run [testo, grassetto, link]
import re, json, html, sys
s = open('scratchpad/prod-render/cof-src/page.html', encoding='utf-8').read()
s = s[s.find('<div class="content d-flex flex-column gap-3">'):]
abstract = html.unescape(re.sub(r'<[^>]+>', '', re.search(r'<h3 class="h4 fw-medium">(.*?)</h3>', s, re.S).group(1))).strip()
row = re.search(r'<div class=row>(.*?)</div>', s, re.S).group(1)
paras = []
for m in re.finditer(r'<p([^>]*)>(.*?)</p>', row, re.S):
    attrs, inner = m.groups()
    runs = []
    for tok in re.split(r'(<strong>.*?</strong>|<u>.*?</u>)', inner, flags=re.S):
        if not tok: continue
        bold = tok.startswith('<strong>'); link = tok.startswith('<u>')
        t = html.unescape(re.sub(r'<[^>]+>', '', tok))
        if t: runs.append([t, bold, link])
    paras.append({'cls': re.search(r'class="?([^">]*)', attrs).group(1) if 'class' in attrs else '', 'runs': runs})
json.dump({'abstract': abstract, 'paras': paras}, open('scratchpad/prod-render/cof-src/cof-data.json', 'w'), ensure_ascii=False, indent=1)
for p in paras: print(p['cls'][:20], [(r[0][:25], r[1], r[2]) for r in p['runs']])
