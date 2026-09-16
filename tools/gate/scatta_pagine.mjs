// Rende le pagine d'esempio del kit Corporate alle larghezze dei frame Figma, a
// scala 1, pagina intera, e ne misura le altezze.
//
// LARGHEZZE: quelle dei frame di «Pagine di esempio» nel file UI Library -
// Corporate, una per breakpoint Bootstrap 5:
//   xs 360 · xs 414 · sm 744 · md 834 · lg 1024 · xl 1368 · xxl 1728
//   (soglie del kit: 576 · 768 · 992 · 1200 · 1400 — core.css)
//
// PROTOCOLLO (ereditato dal progetto Poste.it, dove ogni punto e' stato pagato):
// - le immagini pigre si forzano PRIMA del parse (attributo, non proprieta');
// - la pagina NON si scorre: lo scroll muove caroselli e header sticky;
// - i caroselli Swiper si fermano sulla slide 0 e si VERIFICA che ci siano;
// - animazioni e transizioni si spengono DOPO aver fermato i caroselli;
// - l'altezza e' il fondo piu' basso fra i figli del body, mai `scrollHeight`
//   (si aggancia al viewport sulle pagine corte), e non si arrotonda.
//
// USO: node tools/gate/scatta_pagine.mjs [--pagine=index,menu] [--larghezze=360,1368] [--rifai] [--solo-misure]
import { existsSync, mkdirSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'html kit')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8277))
const OUT = arg('out', join(ROOT, 'scratchpad', 'kit-render'))
const RIFAI = process.argv.includes('--rifai')
const SOLO_MISURE = process.argv.includes('--solo-misure')
const SOLO = arg('pagine', '') ? arg('pagine', '').split(',') : null
const LARG = arg('larghezze', '360,414,744,834,1024,1368,1728').split(',').map(Number)
mkdirSync(OUT, { recursive: true })

const pagine = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n')
  .map(r => r.split('\t')).filter(([n]) => !SOLO || SOLO.includes(n))

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const esito = []
const artefatti = []

try {
  for (const [nome, path] of pagine) {
    if (!SOLO_MISURE && !RIFAI && LARG.every(L => existsSync(join(OUT, `${nome}-${L}.png`)))) {
      process.stderr.write(`${nome}: gia' presente, salto\n`); continue
    }
    const file = `__gate_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('node', [join(ROOT, 'tools', 'ssi_inline.mjs'), path, file], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] }) }
    catch (e) { esito.push({ nome, errore: 'ssi_inline: ' + e.message }); continue }
    artefatti.push(join(KIT, file))

    for (const L of LARG) {
      if (!SOLO_MISURE && !RIFAI && existsSync(join(OUT, `${nome}-${L}.png`))) continue
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle', timeout: 45000 })
        const zero = await attendiImmagini(pg)
        if (zero.length) process.stderr.write(`  ⚠ ${nome}@${L}: ${zero.length} immagini a 0x0: ${zero.slice(0, 3).join(', ')}\n`)
        await pg.evaluate(() => document.fonts && document.fonts.ready)

        // caroselli Swiper: autoplay fermo, slide 0, verificato
        const fermato = await pg.evaluate(async () => {
          const els = [...document.querySelectorAll('.swiper')].filter(e => e.swiper)
          if (!els.length) return 'nessun carosello'
          const attesa = ms => new Promise(r => setTimeout(r, ms))
          for (let giro = 0; giro < 6; giro++) {
            for (const e of els) { try { e.swiper.autoplay && e.swiper.autoplay.stop(); e.swiper.slideTo(0, 0, false) } catch (_) {} }
            await attesa(300)
            if (els.every(e => e.swiper.activeIndex === 0 || e.swiper.params.loop && e.swiper.realIndex === 0)) return `ok ${els.length} in ${giro + 1} giri`
          }
          return 'NON fermato: ' + els.map(e => e.swiper.realIndex).join(',')
        })
        if (/NON/.test(fermato)) throw new Error('carosello non sulla slide 0 (' + fermato + ')')
        await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
        await pg.waitForTimeout(500)

        const misure = await pg.evaluate(() => {
          const r = n => Math.round(n.getBoundingClientRect().height * 10000) / 10000
          const q = s => document.querySelector(s)
          const fondo = Math.max(0, ...[...document.body.children]
            .filter(n => n.getBoundingClientRect().height > 0)
            .map(n => n.getBoundingClientRect().bottom + window.scrollY))
          const main = q('main')
          return {
            doc: Math.round(fondo * 10000) / 10000,
            header: q('header') && r(q('header')),
            main: main && r(main),
            footer: q('footer') && r(q('footer')),
            nImg: document.querySelectorAll('main img').length,
            sezioni: main ? [...main.children].filter(n => n.getBoundingClientRect().height > 0).map(n => ({
              cls: n.className.replace(/\s+/g, ' ').trim().slice(0, 120), id: n.id || null, h: r(n),
            })) : [],
          }
        })
        if (!SOLO_MISURE)
          await pg.screenshot({ path: join(OUT, `${nome}-${L}.png`), fullPage: true, clip: { x: 0, y: 0, width: L, height: misure.doc } })
        esito.push({ nome, larghezza: L, fermato, immaginiAZero: zero, ...misure })
        process.stderr.write(`${nome} @${L} h=${misure.doc} (${fermato})\n`)
      } catch (e) {
        esito.push({ nome, larghezza: L, errore: e.message })
        process.stderr.write(`ERRORE ${nome} @${L}: ${e.message}\n`)
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) if (existsSync(f)) unlinkSync(f)
}

writeFileSync(join(OUT, 'misure-ultima-corsa.json'), JSON.stringify(esito, null, 1))
// la base delle altezze: si FONDE con quella esistente, ordinata per nome e larghezza numerica
const TSV = join(ROOT, 'scratchpad', 'ciclo-schermate', 'kit-altezze.tsv')
mkdirSync(join(ROOT, 'scratchpad', 'ciclo-schermate'), { recursive: true })
const righe = new Map()
if (existsSync(TSV)) for (const r of readFileSync(TSV, 'utf8').trim().split('\n')) { const [n, w, h] = r.split('\t'); righe.set(`${n}\t${w}`, h) }
for (const e of esito) if (!e.errore) righe.set(`${e.nome}\t${e.larghezza}`, String(e.doc))
const k = s => { const [n, w] = s.split('\t'); return [n, Number(w)] }
writeFileSync(TSV, [...righe].sort(([a], [c]) => { const [na, wa] = k(a), [nc, wc] = k(c); return na.localeCompare(nc) || wa - wc })
  .map(([kk, v]) => `${kk}\t${v}`).join('\n') + '\n')
const err = esito.filter(e => e.errore)
console.error(`\n${esito.length} scatti, ${err.length} errori; kit-altezze.tsv ${righe.size} righe`)
if (err.length) { console.error(err.map(e => `  ${e.nome}@${e.larghezza}: ${e.errore}`).join('\n')); process.exit(1) }
