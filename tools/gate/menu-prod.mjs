// Il menu di navigazione della PRODUZIONE (posteitaliane.it): albero dei pannelli del drilldown e, con
// `--misure`, geometria delle voci e del comando dell'header alle sei tele. Nato il 26/09 per il prototipo del menu.
//
// L'albero si legge a 1280 dal DOM **chiuso**: i pannelli non aperti sono `display: none`, ma il markup c'è tutto
// (63 `.drilldown-section`, 32 pannelli). Nessuna `.card` e nessuna immagine nel menu di produzione (26/09): le
// card-mini sono solo del kit.
//
// Con `--misure` apre il menu (`#mn-btn-ctrl`), apre `--voce` (predefinita «Azienda») e per ogni voce di quel
// pannello scrive riquadro, righe e padding del link; poi il comando di chiusura (`#mn-btn-ctrl-close`: «✕ Chiudi»
// da md, solo icona sotto). ⚠ La larghezza della finestra va data al **contesto** (`newContext({ viewport })`):
// passata a `newPage` viene ignorata in silenzio e si misura sempre a 1280×720.
//
//   node tools/gate/menu-prod.mjs [--out=scratchpad/menu-prod.json]
//   node tools/gate/menu-prod.mjs --misure [--voce=Azienda] [--larghezze=375,744,834,1024,1280,1920]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { execSync } from 'node:child_process'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const MISURE = process.argv.includes('--misure')
const VOCE = arg('voce', 'Azienda')
const LARG = arg('larghezze', '375,744,834,1024,1280,1920').split(',').map(Number)
const OUT = join(ROOT, arg('out', 'scratchpad/menu-prod.json'))
const URL0 = 'https://www.posteitaliane.it/'

// la CA del proxy si appunta, non si spegne la verifica (v. prod.mjs)
function bandiereCa() {
  const ca = '/root/.ccr/agent-proxy-ca.crt'
  if (!existsSync(ca)) return []
  const spki = execSync(`openssl x509 -in ${ca} -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | openssl enc -base64`).toString().trim()
  return [`--ignore-certificate-errors-spki-list=${spki}`]
}
const { chromium } = await import(join(ROOT, 'node_modules/playwright-core/index.mjs'))
const b = await chromium.launch({ executablePath: trovaChromium(), args: bandiereCa() })
const pagina = async w => { const pg = await (await b.newContext({ viewport: { width: w, height: 1000 } })).newPage(); await pg.goto(URL0, { waitUntil: 'load', timeout: 90000 }); await pg.waitForTimeout(2500); return pg }

if (!MISURE) {
  const pg = await pagina(1280)
  const albero = await pg.evaluate(() => {
    const clean = s => (s || '').replace(/\s+/g, ' ').trim()
    return [...document.querySelectorAll('.section-drilldown-menu .drilldown-layer-wrap')].map(p => ({
      id: p.id, layer: (p.closest('[id^=layer-]') || {}).id,
      sections: [...p.querySelectorAll('.drilldown-section-obj')].map(s => ({
        heading: clean((s.querySelector('.heading') || {}).textContent),
        items: [...s.querySelectorAll(':scope ul > li')].map(li => { const btn = li.querySelector('button'), a = li.querySelector('a'); return { t: clean((btn || a || li).textContent), son: btn ? (btn.getAttribute('aria-controls') || '') : '', href: a ? a.getAttribute('href') : '' } }),
        card: !!s.querySelector('.card')
      })),
      back: clean((p.querySelector('.drilldown-section-pinned') || {}).textContent)
    }))
  })
  mkdirSync(dirname(OUT), { recursive: true }); writeFileSync(OUT, JSON.stringify(albero, null, 1))
  console.log(albero.length + ' pannelli → ' + OUT)
  for (const p of albero) console.log(p.id, p.layer, '|', p.sections.map(s => (s.heading || '-') + ': ' + s.items.map(i => i.t + (i.son ? '›' : '')).join(', ') + (s.card ? ' [card]' : '')).join(' || '))
} else {
  for (const w of LARG) {
    const pg = await pagina(w)
    await pg.click('#mn-btn-ctrl'); await pg.waitForTimeout(1200)
    const r = await pg.evaluate(async voce => {
      const vis = e => e.getBoundingClientRect().width > 0
      const cmd = () => { const t = [...document.querySelectorAll('#mn-btn-ctrl, #mn-btn-ctrl-close')].find(vis); if (!t) return null; const r = t.getBoundingClientRect(); return { id: t.id, box: [r.x, r.y, r.width, r.height].map(Math.round), testo: [...t.querySelectorAll('*')].filter(e => !e.children.length && vis(e) && e.textContent.trim()).map(e => e.textContent.trim()).join(' ') } }
      const b = [...document.querySelectorAll('.drilldown-menu button')].find(x => x.textContent.trim() === voce); b && b.click()
      await new Promise(r => setTimeout(r, 1200))
      const pan = document.getElementById(b.getAttribute('aria-controls'))
      const voci = [...pan.querySelectorAll('li')].filter(vis).map(li => { const a = li.querySelector('a,button'), cs = getComputedStyle(a), r = li.getBoundingClientRect(); return { t: li.textContent.trim(), box: [r.x, r.y, r.width, r.height].map(v => +v.toFixed(2)), righe: Math.round((a.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)) / parseFloat(cs.lineHeight)), padding: cs.padding } })
      return { comando: cmd(), voci }
    }, VOCE)
    console.log(w, 'comando', JSON.stringify(r.comando))
    for (const v of r.voci) console.log('  ', v.box.join(' '), v.righe + 'r', v.padding, v.t)
    await pg.close()
  }
}
await b.close()
