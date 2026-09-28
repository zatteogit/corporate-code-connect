// Sonda della PRODUZIONE (posteitaliane.it), con lo stesso protocollo di
// `scatta_pagine.mjs`: e' il kit, servito da un altro host.
//
// PERCHE' SERVE. Il pacchetto in `html kit/` e' la v1.2.2; il sito e' piu'
// avanti e monta meta' delle pagine col JavaScript, quindi il sorgente non
// basta: la verita' e' il DOM renderizzato, come sempre in questo progetto.
//
// PROTOCOLLO (identico al kit, perche' le trappole sono le stesse):
// - immagini pigre forzate PRIMA del parse;
// - la pagina NON si scorre (lo scroll muove sticky e caroselli);
// - Swiper fermo sulla slide 0 e verificato;
// - animazioni spente DOPO aver fermato i caroselli;
// - l'altezza e' il fondo piu' basso fra i figli del body, non `scrollHeight`.
//
// USO:
//   node tools/gate/prod.mjs --pagine=home --larghezze=375,1024
//   node tools/gate/prod.mjs --pagine=home --solo-misure
//   node tools/gate/prod.mjs --url=https://... --nome=prova
//   node tools/gate/prod.mjs --pagine=home --larghezze=1024 --solo-misure \
//        --selettori='main > section:nth-of-type(3) *' --stili=font-size --max=40
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { execSync } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

// LA RETE DI QUESTO CONTAINER PASSA DA UN PROXY CHE RI-TERMINA IL TLS, e Chromium
// non legge la configurazione di CA che il resto degli strumenti usa: parte con un
// profilo temporaneo, quindi lo store NSS di `$HOME/.pki/nssdb` non lo vede e ogni
// `goto` muore con ERR_CERT_AUTHORITY_INVALID.
//
// Non si spegne la verifica (`--ignore-certificate-errors`, `ignoreHTTPSErrors`):
// si **appunta** la chiave pubblica della CA del proxy, che sta in chiaro in
// `/root/.ccr/agent-proxy-ca.crt`. Con `--ignore-certificate-errors-spki-list`
// Chromium accetta quella e **solo** quella: ogni altro certificato resta
// verificato come prima. Se il file non c'e' (fuori da questo container) la
// bandiera non si passa e non cambia niente.
function bandiereCa() {
  const ca = '/root/.ccr/agent-proxy-ca.crt'
  if (!existsSync(ca)) return []
  try {
    const spki = execSync(`openssl x509 -in ${ca} -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | openssl enc -base64`).toString().trim()
    return [`--ignore-certificate-errors-spki-list=${spki}`]
  } catch (e) { process.stderr.write('CA del proxy non leggibile: ' + e.message + '\n'); return [] }
}

const ROOT = new URL('../..', import.meta.url).pathname
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const OUT = arg('out', join(ROOT, 'scratchpad', 'prod-render'))
const LARG = arg('larghezze', '375,744,834,1024,1280,1920').split(',').map(Number)
const SOLO_MISURE = process.argv.includes('--solo-misure')
const RIFAI = process.argv.includes('--rifai')
const ATTESA = Number(arg('attesa', 4000))   // ms in piu' per il contenuto montato dal JS
// SONDA DI SELETTORI SULLA PRODUZIONE. `misura_elementi.mjs` misura il kit servito
// da file; qui serve la stessa cosa sul sito vero, perche' meta' delle fasce le
// monta il JavaScript e il sorgente non le contiene. Stesso tetto per selettore
// (`--max`), stessa regola: un selettore che finisce in `::before`/`::after`
// misura lo pseudo-elemento ricomponendo la scatola dal calcolato.
// ⚠ Per uno pseudo `position: absolute` la `x` cosi' ricomposta e' quella del
// genitore LETTERALE, non del blocco contenitore (CODA 4.279): si controlla chi
// e' `position: relative` prima di fidarsi.
const SELETTORI = arg('selettori', '') ? arg('selettori', '').split(',').map(s => s.trim()).filter(Boolean) : []
const STILI = arg('stili', '') ? arg('stili', '').split(',').map(s => s.trim()).filter(Boolean) : []
const MAX = Number(arg('max', 50)) // un tetto basso taglia la coda in silenzio (CODA 4.53)
const TESTO = Number(arg('testo', 160))   // caratteri di testo per riga del TSV
// `--prima=<js>` gira nella pagina dopo il caricamento e prima della misura (poi 800 ms): per gli stati che
// esistono solo dopo un'interazione, come un accordion aperto. Non manda niente al sito: tocca solo il DOM.
const PRIMA = arg('prima', '')
const ATTR = arg('attr', '') ? arg('attr', '').split(',').map(s => s.trim()).filter(Boolean) : []   // attributi del DOM (src, currentSrc, data-pi-overlay…)
mkdirSync(OUT, { recursive: true })

const MAPPA = join(ROOT, 'scratchpad', 'pagine-produzione.tsv')
let pagine
if (arg('url', '')) pagine = [[arg('nome', 'prova'), arg('url', '')]]
else {
  const solo = arg('pagine', '') ? arg('pagine', '').split(',') : null
  pagine = readFileSync(MAPPA, 'utf8').trim().split('\n').map(r => r.split('\t'))
    .filter(([n]) => !solo || solo.includes(n))
}
if (!pagine.length) { console.error('nessuna pagina: controlla --pagine'); process.exit(2) }

const { chromium } = await import('playwright-core')
const b = await chromium.launch({ executablePath: trovaChromium(), args: bandiereCa() })
const esito = []
const selRighe = []
try {
  for (const [nome, url] of pagine) {
    for (const L of LARG) {
      const png = join(OUT, `${nome}-${L}.png`)
      if (!SOLO_MISURE && !RIFAI && existsSync(png)) { process.stderr.write(`${nome}@${L}: gia' presente, salto\n`); continue }
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1,
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' })
      try {
        await preparaPagina(pg)
        // ⚠ `networkidle` non scatta mai sul sito vero: analytics e long-polling tengono
        // la rete sveglia. Si aspetta il `load` e poi si da' tempo al JS di montare.
        await pg.goto(url, { waitUntil: 'load', timeout: 90000 })
        // il contenuto montato dal JS arriva dopo il networkidle: si aspetta e si rilegge
        await pg.waitForTimeout(ATTESA)
        // IL BANNER DEI COOKIE E' UN OVERLAY, NON LAYOUT: sta `position: fixed`, quindi
        // non entra nelle altezze (verificato: la somma delle fasce piu' gli stacchi fa
        // esattamente `main`), ma negli scatti copre due fasce. Si toglie dal DOM invece
        // di cliccare «Accetta» o «Rifiuta»: cliccare manda un consenso vero al sito, e
        // una sonda non deve avere effetti collaterali fuori dal proprio container.
        const bannerTolti = await pg.evaluate(() => {
          const sel = ['.content-alert-browser', '#trustarc-banner-overlay', '#trustarc-banner',
            '#iubenda-cs-banner', '.iubenda-cs-container', '#onetrust-consent-sdk',
            '#cookie-banner', '.cookie-banner', '.modal-backdrop']
          let n = 0
          for (const s of sel) for (const e of document.querySelectorAll(s)) { e.remove(); n++ }
          return n
        })
        const zero = await attendiImmagini(pg)
        await pg.evaluate(() => document.fonts && document.fonts.ready)
        const fermato = await pg.evaluate(async () => {
          const els = [...document.querySelectorAll('.swiper')].filter(e => e.swiper)
          if (!els.length) return 'nessun carosello'
          const attesa = ms => new Promise(r => setTimeout(r, ms))
          for (let giro = 0; giro < 6; giro++) {
            for (const e of els) { try { e.swiper.autoplay && e.swiper.autoplay.stop(); e.swiper.slideTo(0, 0, false) } catch (_) {} }
            await attesa(300)
            if (els.every(e => e.swiper.activeIndex === 0 || (e.swiper.params.loop && e.swiper.realIndex === 0))) return `ok ${els.length} in ${giro + 1} giri`
          }
          return 'NON fermato: ' + els.map(e => e.swiper.realIndex).join(',')
        })
        if (/NON/.test(fermato)) throw new Error('carosello non sulla slide 0 (' + fermato + ')')
        await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
        if (PRIMA) {
          await pg.evaluate(codice => { (0, eval)(codice) }, PRIMA)
          await pg.waitForTimeout(800)
        }
        await pg.waitForTimeout(400)

        const misure = await pg.evaluate(() => {
          const r = n => Math.round(n.getBoundingClientRect().height * 10000) / 10000
          const q = s => document.querySelector(s)
          const fondo = Math.max(0, ...[...document.body.children]
            .filter(n => n.getBoundingClientRect().height > 0)
            .map(n => n.getBoundingClientRect().bottom + window.scrollY))
          const main = q('main')
          const visibile = n => n.getBoundingClientRect().height > 0
          const fasce = main ? [...main.children].filter(visibile) : []
          const stacchi = fasce.slice(1).map((n, i) => Math.round((n.getBoundingClientRect().top
            - fasce[i].getBoundingClientRect().bottom) * 100) / 100)
          return {
            doc: Math.round(fondo * 10000) / 10000,
            header: q('header') && r(q('header')),
            main: main && r(main),
            footer: q('footer') && r(q('footer')),
            container: (() => { const c = main && main.querySelector('.container'); return c && Math.round(c.getBoundingClientRect().width * 100) / 100 })(),
            stacchi,
            fasce: fasce.map(n => ({ tag: n.tagName.toLowerCase(),
              cls: (n.className || '').toString().replace(/\s+/g, ' ').trim().slice(0, 140), h: r(n) })),
          }
        })
        if (SELETTORI.length) {
          const righe = await pg.evaluate(({ sel, stili, max, testo, attr }) => {
            const out = []
            for (const s of sel) {
              const m = /^(.*?)::(before|after)$/.exec(s)
              const base = m ? m[1] : s
              const tutti = [...document.querySelectorAll(base)]
              const nodi = tutti.slice(0, max)
              if (!nodi.length) { out.push({ sel: s, i: '', vuoto: true }); continue }
              if (tutti.length > max) out.push({ sel: s, i: '', taglio: `${tutti.length} elementi, misurati ${max}` })
              nodi.forEach((n, i) => {
                const cs = getComputedStyle(n, m ? '::' + m[2] : null)
                const box = n.getBoundingClientRect()
                const num = v => parseFloat(v) || 0
                // per uno pseudo la scatola si ricompone dal calcolato
                const w = m ? num(cs.width) + num(cs.paddingLeft) + num(cs.paddingRight) + num(cs.borderLeftWidth) + num(cs.borderRightWidth) : box.width
                const h = m ? num(cs.height) + num(cs.paddingTop) + num(cs.paddingBottom) + num(cs.borderTopWidth) + num(cs.borderBottomWidth) : box.height
                const x = m ? box.left + num(cs.left) : box.left
                const y = m ? box.top + window.scrollY + num(cs.top) : box.top + window.scrollY
                const r = { sel: s, i, tag: n.tagName.toLowerCase(),
                  cls: (n.className || '').toString().replace(/\s+/g, ' ').trim().slice(0, 120),
                  w: Math.round(w * 10000) / 10000, h: Math.round(h * 10000) / 10000,
                  x: Math.round(x * 10000) / 10000, y: Math.round(y * 10000) / 10000,
                  testo: m ? '' : (n.textContent || '').replace(/\s+/g, ' ').trim().slice(0, testo) }
                for (const k of stili) r[k] = cs.getPropertyValue(k)
                for (const a of attr) r['@' + a] = a === 'currentSrc' ? (n.currentSrc || '') : (n.getAttribute(a) || '')
                out.push(r)
              })
            }
            return out
          }, { sel: SELETTORI, stili: STILI, max: MAX, testo: TESTO, attr: ATTR })
          for (const r of righe) {
            if (r.taglio) { process.stderr.write(`⚠ tetto --max a ${nome} @${L}: ${r.sel}: ${r.taglio}\n`); continue }
            selRighe.push({ pagina: nome, larghezza: L, ...r })
          }
        }
        if (!SOLO_MISURE) await pg.screenshot({ path: png, fullPage: true, clip: { x: 0, y: 0, width: L, height: misure.doc } })
        esito.push({ nome, url, larghezza: L, fermato, bannerTolti, immaginiAZero: zero.length, ...misure })
        process.stderr.write(`${nome} @${L} h=${misure.doc} fasce=${misure.fasce.length} (${fermato})\n`)
      } catch (e) {
        esito.push({ nome, url, larghezza: L, errore: e.message })
        process.stderr.write(`ERRORE ${nome} @${L}: ${e.message}\n`)
      }
      await pg.close()
    }
  }
} finally { await b.close() }

writeFileSync(join(OUT, 'misure.json'), JSON.stringify(esito, null, 1))
if (selRighe.length) {
  const cols = ['pagina', 'larghezza', 'sel', 'i', 'tag', 'cls', 'w', 'h', 'x', 'y', 'testo', ...STILI, ...ATTR.map(a => '@' + a)]
  const tsv = [cols.join('\t'), ...selRighe.map(r => cols.map(c => (r[c] === undefined ? '' : String(r[c]).replace(/[\t\n]/g, ' '))).join('\t'))].join('\n')
  writeFileSync(join(OUT, 'selettori.tsv'), tsv + '\n')
  console.error(`${selRighe.length} righe di selettori → ${join(OUT, 'selettori.tsv')}`)
}
const err = esito.filter(e => e.errore)
console.error(`\n${esito.length} misure, ${err.length} errori → ${join(OUT, 'misure.json')}`)
if (err.length) process.exit(1)
