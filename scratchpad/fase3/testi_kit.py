#!/usr/bin/env python3
"""Estrae le stringhe di testo visibile dalle pagine del kit (HTML risolto)."""
import re, sys, json, html, os

SALTA = re.compile(r'<(script|style|svg|title)\b[^>]*>.*?</\1>', re.S | re.I)
COMM  = re.compile(r'<!--.*?-->', re.S)
TAG   = re.compile(r'<[^>]+>')

def norm(s):
    s = html.unescape(s)
    s = s.replace(' ', ' ').replace('’', "'").replace('‘', "'")
    s = s.replace('“', '"').replace('”', '"')
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def estrai(path):
    s = open(path, encoding='utf-8').read()
    # via header/footer: si confrontano solo main + le fasce
    m = re.search(r'<main\b[^>]*>(.*)</main>', s, re.S)
    if m: s = m.group(1)
    s = SALTA.sub(' ', s)
    s = COMM.sub(' ', s)
    # NON si toglie il visually-hidden: l'insieme del kit deve essere il piu
    # INCLUSIVO possibile, altrimenti una stringa che c'e' davvero risulta
    # «segnaposto» solo perche' il filtro l'ha mangiata.
    pezzi = [norm(x) for x in TAG.split(s)]
    return [p for p in pezzi if p and len(p) > 1]

if __name__ == '__main__':
    out = {}
    for p in sys.argv[1:]:
        nome = os.path.basename(p).replace('__v_', '').replace('.html', '')
        out[nome] = estrai(p)
    print(json.dumps(out, ensure_ascii=False))
