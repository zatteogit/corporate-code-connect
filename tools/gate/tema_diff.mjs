// Diff dei colori fra tema chiaro e scuro, elemento per elemento, sul DOM renderizzato.
// Serve a decidere quali token della collection `Theme` hanno un'àncora nel kit: un colore
// sta in `Theme` solo se il kit, messo `data-bs-theme=dark`, lo rende diverso.
//
// USO: node tools/gate/tema_diff.mjs [--larghezza=1024] [--pagine=tutte] [--provini=tutti]
//   → scratchpad/tema/diff.tsv (una riga per firma di classi + proprietà: chiaro → scuro, conteggio, dove)
import { existsSync, readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'html kit')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const L = Number(arg('larghezza', 1024))
const PORTA = Number(arg('porta', 8281))
const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const catalogo = readFileSync(join(ROOT, 'scratchpad', 'vetrine.tsv'), 'utf8').trim().split('\n').slice(1).map(r => r.split('\t'))
const involucro = (incs) => `<!DOCTYPE html>
<html lang="it">
<head>
<!--#set var="core_resources" value="on" -->
<!--#set var="swiper_resources" value="on" -->
<!--#set var="masonry_resources" value="on" -->
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
<title>provini</title>
</head>
<body>
<main><div class="p-3 p-md-4"><div class="container">
${incs.map(i => `<!--#include virtual="${i}" -->`).join('\n')}
</div></div></main>
<!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
</body>
</html>
`
const artefatti = []
const bersagli = pagine.map(([n, p]) => [n, p])
const wrap = '__wrap_tema_provini.shtml'
writeFileSync(join(KIT, wrap), involucro([...new Set(catalogo.map(r => r[2]))]))
artefatti.push(join(KIT, wrap))
bersagli.push(['provini', '/' + wrap])

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const agg = new Map()
const PROPS = ['color', 'background-color', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'fill', 'stroke', 'outline-color', 'background-image', 'box-shadow', 'opacity', 'filter', 'text-decoration-color']
try {
  for (const [nome, path] of bersagli) {
    const file = `__tema_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('node', [join(ROOT, 'tools', 'ssi_inline.mjs'), path, file], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] }) }
    catch (e) { console.error(`${nome}: ssi_inline: ${e.message}`); continue }
    artefatti.push(join(KIT, file))
    const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
    await preparaPagina(pg)
    await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle', timeout: 60000 })
    await attendiImmagini(pg)
    await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
    const leggi = () => pg.evaluate((PROPS) => {
      const out = []
      const firma = el => {
        const parti = []
        let e = el
        for (let k = 0; k < 3 && e && e !== document.body; k++, e = e.parentElement) {
          const c = [...e.classList].filter(x => !/^(col|row|g-|gx-|gy-|m[tbsexy]?-|p[tbsexy]?-|d-|flex-|align-|justify-|order-|w-|h-|mx-|my-|px-|py-|offset-|text-(start|end|center)|position-|swiper-slide-(active|next|prev|visible|fully)|aos)/.test(x)).slice(0, 4)
          parti.unshift(e.tagName.toLowerCase() + (c.length ? '.' + c.join('.') : ''))
        }
        return parti.join(' > ')
      }
      const tutti = [...document.body.querySelectorAll('*')]
      tutti.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        if (r.width === 0 && r.height === 0) return
        for (const ps of [null, '::before', '::after']) {
          const cs = getComputedStyle(el, ps)
          if (ps && (cs.content === 'none' || cs.content === 'normal')) continue
          const v = {}
          for (const p of PROPS) v[p] = cs.getPropertyValue(p)
          // i bordi contano solo se hanno spessore
          for (const lato of ['top', 'right', 'bottom', 'left']) if (parseFloat(cs.getPropertyValue(`border-${lato}-width`)) === 0) delete v[`border-${lato}-color`]
          if (cs.outlineStyle === 'none') delete v['outline-color']
          out.push({ i, ps: ps || '', firma: firma(el) + (ps || ''), v })
        }
      })
      return out
    }, PROPS)
    const chiaro = await leggi()
    await pg.evaluate(() => document.documentElement.setAttribute('data-bs-theme', 'dark'))
    await pg.waitForTimeout(300)
    const scuro = await leggi()
    const mappa = new Map(scuro.map(x => [x.i + x.ps, x]))
    for (const c of chiaro) {
      const s = mappa.get(c.i + c.ps)
      if (!s) continue
      for (const p of Object.keys(c.v)) {
        if (!(p in s.v) || c.v[p] === s.v[p]) continue
        const k = `${c.firma}\t${p}\t${c.v[p].slice(0, 120)}\t${s.v[p].slice(0, 120)}`
        const a = agg.get(k) || { n: 0, dove: new Set() }
        a.n++; a.dove.add(nome); agg.set(k, a)
      }
    }
    await pg.close()
    process.stderr.write(`${nome}: fatto\n`)
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) try { unlinkSync(f) } catch (_) {}
}
mkdirSync(join(ROOT, 'scratchpad', 'tema'), { recursive: true })
const righe = [...agg].map(([k, a]) => `${k}\t${a.n}\t${[...a.dove].join(',')}`).sort()
writeFileSync(join(ROOT, 'scratchpad', 'tema', 'diff.tsv'), 'firma\tproprietà\tchiaro\tscuro\tn\tdove\n' + righe.join('\n') + '\n')
console.log(`${righe.length} righe → scratchpad/tema/diff.tsv`)
