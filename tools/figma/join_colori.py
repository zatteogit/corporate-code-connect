#!/usr/bin/env python3
"""Join fra la palette del kit e i colori primitivi della library Figma.

    node tools/figma/variabili.mjs           # prima: serve il DTCG delle variabili
    python3 tools/figma/join_colori.py [--out scratchpad/fondamenta]

Il join è **per valore**, non per nome: le due sponde usano vocabolari diversi
(il kit dice `$color_primary_20`, Figma dice `colors/ultramarine-blue/25`), e un
diff per nome riporterebbe zero corrispondenze su due palette quasi identiche.

Per ogni colore Figma senza gemello nella palette del kit si applica la regola
dell'ancora: si cerca il valore in **tutto** il kit (css, scss, html, js, svg),
non solo in `_variables.scss`. Un colore usato in una regola CSS è ancorato
anche se non ha una variabile SCSS che lo nomina.
"""

import argparse
import json
import pathlib
import re
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
KIT = REPO / "html kit"
SCSS = KIT / "dist/assets/core/scss/dls/_variables.scss"
DTCG_FIGMA = REPO / "scratchpad/figma/variabili.dtcg.json"

# Estensioni in cui cercare l'ancora di un colore.
ANCORE = ["*.css", "*.scss", "*.html", "*.shtml", "*.js", "*.svg"]

# DOVE cercarla. `docs/assets/core/` è la pelle del **sito di documentazione**
# (`core-docs.css`, le classi `main-pills*`), non il design system: un colore che sta
# solo lì non è ancorato nel kit. Il kit è `dist/`; della vetrina conta solo il markup
# dei provini, che è markup del kit mostrato dalla vetrina.
RAMI = ["dist", "docs/includes/code"]


def norm(hex_str: str) -> str:
    """#RGB / #RRGGBB / #RRGGBBAA -> #rrggbbaa, alfa esplicita."""
    h = hex_str.lower().lstrip("#")
    if len(h) in (3, 4):
        h = "".join(c * 2 for c in h)
    if len(h) == 6:
        h += "ff"
    return "#" + h


def rgba_norm(m: re.Match) -> str:
    parti = [p.strip() for p in re.split(r"[,/\s]+", m.group(1).strip()) if p.strip()]
    if len(parti) < 3:
        return ""
    try:
        r, g, b = (int(round(float(x))) for x in parti[:3])
    except ValueError:
        return ""
    a = 1.0
    if len(parti) > 3:
        a = float(parti[3][:-1]) / 100 if parti[3].endswith("%") else float(parti[3])
    return "#%02x%02x%02x%02x" % (r, g, b, int(round(a * 255)))


def palette_kit() -> dict[str, list[str]]:
    """$nome -> valore normalizzato, da _variables.scss."""
    fuori: dict[str, list[str]] = {}
    for riga in SCSS.read_text(encoding="utf8").splitlines():
        m = re.match(r"\s*\$(color_[a-z0-9_]+)\s*:\s*([^;]+);", riga)
        if not m:
            continue
        val = m.group(2).strip()
        h = re.match(r"^#([0-9a-fA-F]{3,8})$", val)
        if h:
            fuori.setdefault(norm(val), []).append("$" + m.group(1))
    return fuori


def colori_figma() -> tuple[dict[str, list[str]], list[str]]:
    """Colori *letterali* delle variabili locali, per valore.

    Restituisce anche i letterali che stanno fuori da `Primitive`: un token
    semantico o di tema che porta un colore scritto a mano invece di un alias è
    un salto di livello, e si vede solo qui.
    """
    doc = json.loads(DTCG_FIGMA.read_text(encoding="utf8"))["tokens"]
    fuori: dict[str, list[str]] = {}
    salti: list[str] = []

    def cammina(nodo, path):
        for k, v in nodo.items():
            if isinstance(v, dict) and "$value" in v:
                if v.get("$type") == "color" and isinstance(v["$value"], str) and v["$value"].startswith("#"):
                    nome = "/".join(path + [k])
                    fuori.setdefault(norm(v["$value"]), []).append(nome)
                    if path and path[0] != "Primitive":
                        salti.append(f"{nome} = {v['$value']}")
            elif isinstance(v, dict):
                cammina(v, path + [k])

    cammina(doc, [])
    return fuori, sorted(salti)


def cerca_ancora(valore: str) -> list[str]:
    """File del kit che contengono il colore, in una qualsiasi delle sue forme.

    Si cerca in `dist/` e nei provini della vetrina, non in `docs/assets/`.

    Un colore con alfa NON si cerca nella forma a sei cifre: `#000000` sta in
    ogni foglio di stile del mondo e farebbe risultare ancorato qualunque nero
    trasparente. Con alfa si cercano solo la forma a otto cifre e `rgba()`.
    """
    rr, gg, bb, aa = (int(valore[i : i + 2], 16) for i in (1, 3, 5, 7))
    if aa == 255:
        forme = {valore[:7], valore[:7].upper()}
        if valore[1] == valore[2] and valore[3] == valore[4] and valore[5] == valore[6]:
            forme |= {"#" + valore[1] + valore[3] + valore[5], "#" + (valore[1] + valore[3] + valore[5]).upper()}
        forme |= {f"rgb({rr}, {gg}, {bb})", f"rgb({rr},{gg},{bb})"}
    else:
        forme = {valore, valore.upper()}
        a = aa / 255
        # `rgba(0, 0, 0, 0.12)`, `rgba(0,0,0,.12)`: due decimali bastano per
        # tutte le alfa che il kit scrive a mano.
        for testo in (f"{a:.2f}".rstrip("0").rstrip("."), f"{a:.2f}".rstrip("0").rstrip(".").lstrip("0")):
            forme |= {f"rgba({rr}, {gg}, {bb}, {testo})", f"rgba({rr},{gg},{bb},{testo})"}
    cmd = ["grep", "-rIl", "--include=" + ANCORE[0]]
    for est in ANCORE[1:]:
        cmd.append("--include=" + est)
    for f in sorted(forme):
        cmd += ["-e", f]
    cmd += [str(KIT / r) for r in RAMI]
    res = subprocess.run(cmd, capture_output=True, text=True)
    # splitlines, non split: «html kit» contiene uno spazio.
    return [str(pathlib.Path(p).relative_to(REPO)) for p in res.stdout.splitlines() if p.strip()]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="scratchpad/fondamenta")
    args = ap.parse_args()
    if not DTCG_FIGMA.exists():
        print(f"manca {DTCG_FIGMA.relative_to(REPO)}: esegui prima tools/figma/variabili.mjs", file=sys.stderr)
        return 2

    kit = palette_kit()
    fig, salti = colori_figma()
    out = REPO / args.out
    out.mkdir(parents=True, exist_ok=True)

    righe = []
    for val in sorted(set(kit) | set(fig)):
        nomi_kit = kit.get(val, [])
        nomi_fig = fig.get(val, [])
        if nomi_kit and nomi_fig:
            stato = "coppia"
        elif nomi_kit:
            stato = "solo kit"
        else:
            stato = "solo Figma"
        ancore = [] if nomi_kit else cerca_ancora(val)
        if stato == "solo Figma" and ancore:
            stato = "solo Figma, ancorato nel kit"
        righe.append((stato, val, ", ".join(nomi_kit), ", ".join(nomi_fig), ", ".join(ancore)))

    tsv = out / "colori-join.tsv"
    tsv.write_text(
        "\t".join(["stato", "valore", "kit (_variables.scss)", "Figma (collection/nome)", "ancore nel kit"]) + "\n"
        + "\n".join("\t".join(r) for r in righe) + "\n",
        encoding="utf8",
    )
    conteggi: dict[str, int] = {}
    for r in righe:
        conteggi[r[0]] = conteggi.get(r[0], 0) + 1
    print(json.dumps({
        "valori": len(righe),
        "palette kit": sum(len(v) for v in kit.values()),
        "colori letterali in Figma": sum(len(v) for v in fig.values()),
        "per stato": conteggi,
        "letterali fuori da Primitive (salto di livello)": salti,
        "scritto": str(tsv.relative_to(REPO)),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
