// Risolve le direttive SSI di una pagina del kit Corporate e scrive l'HTML statico
// da servire alla sonda.
//
//   node tools/ssi_inline.mjs /dist/pages/index.shtml __index.html
//
// Il kit usa, oltre a `#include virtual`, anche `#set`, `#echo` e i condizionali
// `#if expr='v("x") = "y"'` / `#elif` / `#else` / `#endif` (head-tag.shtml sceglie
// i CSS cosi'). Le direttive si valutano IN ORDINE DI DOCUMENTO sul testo gia'
// assemblato, come fa mod_include: una pagina fa `#set` e subito dopo `#include`,
// e lo stesso include puo' essere usato due volte con valori diversi.
//
// ⚠ Guardie, tutte pagate sul progetto Poste.it:
// - la pagina di partenza DEVE esistere: un file vuoto servito alla sonda produce
//   numeri piccoli, puliti e falsi;
// - un include mancante NON ferma (e' un difetto del kit, la pagina si misura lo
//   stesso) ma viene ELENCATO su stderr;
// - un valore di attributo puo' contenere `>` e virgolette escapate (`\"`): si
//   leggono con una regex che li tollera, altrimenti il valore si tronca e la
//   pagina resta valida con dentro un tag rotto.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'

const ROOT = process.env.KIT_ROOT || join(dirname(new URL(import.meta.url).pathname), '..', 'html kit')
const [, , pagina, uscita] = process.argv
if (!pagina || !uscita) {
  console.error('uso: node tools/ssi_inline.mjs /dist/pages/<pagina>.shtml <file-di-uscita>')
  process.exit(2)
}
const mancanti = []
const vars = {}

const leggi = (virt) => {
  const f = join(ROOT, virt)
  if (!existsSync(f)) return null
  return readFileSync(f, 'utf8')
}

// attributo: nome="valore con \" e >" oppure nome='...'
const ATTR = /(\w+)\s*=\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)')/g
const attrs = (s) => {
  const o = {}
  for (const m of s.matchAll(ATTR)) o[m[1]] = (m[2] ?? m[3]).replace(/\\(["'])/g, '$1')
  return o
}

function cond(expr) {
  expr = expr.trim()
  let m
  if ((m = expr.match(/^v\(["']([\w-]+)["']\)\s*(=|==|!=)\s*["']([^"']*)["']$/))) {
    const v = vars[m[1]] ?? ''
    return m[2] === '!=' ? v !== m[3] : v === m[3]
  }
  if ((m = expr.match(/^(!?)\s*v\(["']([\w-]+)["']\)$/))) return !!vars[m[2]] !== (m[1] === '!')
  throw new Error(`condizione SSI non supportata: ${expr}`)
}

// Una direttiva: <!--#nome attributi -->
const DIR = /<!--#(\w+)((?:\s+\w+\s*=\s*(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))*)\s*-->/

function risolvi(testo, depth = 0) {
  if (depth > 20) throw new Error('SSI: profondita\' massima superata')
  let out = ''
  // pila dei condizionali: {attivo, preso, genitore}
  const pila = []
  const attivo = () => pila.every((p) => p.attivo)
  let resto = testo
  for (;;) {
    const m = resto.match(DIR)
    if (!m) { if (attivo()) out += resto; break }
    if (attivo()) out += resto.slice(0, m.index)
    resto = resto.slice(m.index + m[0].length)
    const [, nome, raw] = m
    const a = attrs(raw)
    switch (nome) {
      case 'if': { const ok = attivo() && cond(a.expr); pila.push({ attivo: ok, preso: ok }); break }
      case 'elif': { const p = pila.at(-1); const ok = !p.preso && cond(a.expr); p.attivo = ok; p.preso ||= ok; break }
      case 'else': { const p = pila.at(-1); p.attivo = !p.preso; p.preso = true; break }
      case 'endif': pila.pop(); break
      default:
        if (!attivo()) break
        if (nome === 'set') vars[a.var] = a.value
        else if (nome === 'echo') out += vars[a.var] ?? ''
        else if (nome === 'include') {
          const v = a.virtual || a.file
          const t = leggi(v)
          if (t == null) { mancanti.push(v); out += `<!-- SSI MANCANTE ${v} -->` }
          else out += risolvi(t, depth + 1)
        } else if (nome !== 'config') throw new Error(`direttiva SSI non supportata: ${nome}`)
    }
  }
  if (pila.length) throw new Error('SSI: #if senza #endif')
  return out
}

const src = leggi(pagina)
if (src == null) { console.error(`pagina inesistente: ${join(ROOT, pagina)}`); process.exit(1) }
const html = risolvi(src)
if (/<!--#/.test(html)) { console.error('residui SSI non risolti nel risultato'); process.exit(1) }
writeFileSync(join(ROOT, uscita), html)
if (mancanti.length) console.error(`⚠ include mancanti in ${pagina}: ${[...new Set(mancanti)].join(', ')}`)
console.error(`ok ${pagina} → ${uscita} (${html.length} caratteri)`)
