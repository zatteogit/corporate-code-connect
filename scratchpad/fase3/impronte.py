#!/usr/bin/env python3
"""Impronte compatte delle stringhe del kit, per confrontarle dentro Figma.

Il payload da passare a `use_figma` deve essere piccolo: si passano le impronte
(djb2 in base36) invece delle stringhe. L'algoritmo e' banale di proposito,
perche' deve essere replicabile identico in JS dentro lo script del plugin.
"""
import json, re, sys, html

def norm(s):
    s = html.unescape(s)
    for a, b in ((' ',' '), ('’',"'"), ('‘',"'"), ('“','"'), ('”','"'),
                 (' ',' '), ('–','-'), ('—','-')):
        s = s.replace(a, b)
    s = re.sub(r'\s+', ' ', s).strip().lower()
    return s

def djb2(s):
    h = 5381
    for ch in s:
        h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
    return format(h, 'x')

if __name__ == '__main__':
    d = json.load(open(sys.argv[1]))
    out = {k: sorted({djb2(norm(x)) for x in v}) for k, v in d.items()}
    print(json.dumps(out, separators=(',', ':')))
