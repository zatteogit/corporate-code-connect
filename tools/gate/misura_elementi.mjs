// Misura elementi del kit sul DOM renderizzato: riquadri e stili calcolati, alle
// larghezze dei frame Figma. È la sonda che serve ai componenti, dove l'altezza di
// pagina non dice niente: qui si chiede «quanto è larga questa card a 414» e
// «di che colore è questo bottone», e si risponde col DOM, non col CSS letto.
//
// Stesso protocollo di scatta_pagine.mjs, perché le trappole sono le stesse:
// immagini pigre forzate prima del parse, nessuno scroll (muove sticky e caroselli),
// Swiper fermo sulla slide 0 e verificato, animazioni spente dopo.
//
// USO:
//   node tools/gate/misura_elementi.mjs --pagine=index --larghezze=360,414 \
//        --selettori='.card,.container' --stili=box-shadow,font-size
//   node tools/gate/misura_elementi.mjs --vetrine=ui-cards --selettori='.card'
//   node tools/gate/misura_elementi.mjs --provini=uibutton0001 --selettori='.btn' \
//        --stili=--bs-btn-bg,--bs-btn-color,--bs-btn-border-color
//   node tools/gate/misura_elementi.mjs --provini=uicard0001 --temi=light,dark \
//        --selettori='.card,.card-title' --stili=background-color,color
//
// Le vetrine (`docs/ui-*.shtml`) si passano con --vetrine; le pagine con --pagine
// (nomi di scratchpad/pagine.tsv). L'uscita è un TSV su stdout e, con --out, anche
// su file.
import { existsSync, mkdirSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { preparaPagina, attendiImmagini } from './eager.mjs'
import { trovaChromium } from './chromium.mjs'

const ROOT = new URL('../..', import.meta.url).pathname
const KIT = join(ROOT, 'html kit')
const arg = (k, d) => (process.argv.find(a => a.startsWith(`--${k}=`)) || `=${d}`).split('=').slice(1).join('=')
const PORTA = Number(arg('porta', 8279))
const LARG = arg('larghezze', '360,414,744,834,1024,1368,1728').split(',').map(Number)
const SELETTORI = arg('selettori', '').split(';').flatMap(s => s.split(',')).map(s => s.trim()).filter(Boolean)
const STILI = arg('stili', '').split(',').map(s => s.trim()).filter(Boolean)
const MAX = Number(arg('max', 50))         // quanti elementi per selettore (un tetto basso taglia la coda in silenzio: v. CODA 4.53)
const OUT = arg('out', '')
// `--tema=dark` mette l'attributo che il kit ascolta (`[data-bs-theme=dark]`) sul
// documento, e misura lo stesso provino nel tema scuro. Serve per confrontare i due
// temi elemento per elemento invece di leggere le regole CSS.
const TEMI = arg('temi', arg('tema', 'light')).split(',').map(t => t.trim()).filter(Boolean)
// `--scorri=N` scorre di N pixel PRIMA di misurare. Va usato SOLO per gli stati che
// esistono unicamente dopo uno scorrimento — l'header sticky, i suoi cloni — perché
// scorrere muove anche i caroselli e le animazioni al viewport: ogni altra misura si
// fa a pagina fermja. La colonna `scroll` del TSV dice a che offset è stata presa.
const SCORRI = Number(arg('scorri', 0))
// `--risali=N` torna su di N pixel DOPO essere scesi: l'header sticky del kit si
// rimostra sullo scroll-up, quindi lo stato «scroll» non si vede scendendo e basta.
const RISALI = Number(arg('risali', 0))
// `--prima=<js>` esegue uno script nella pagina prima di misurare, e aspetta 800 ms: serve per gli
// stati che esistono solo dopo un'interazione, come una modale aperta
// (`--prima="bootstrap.Modal.getOrCreateInstance(document.querySelector('#exampleModal')).show()"`).
const PRIMA = arg('prima', '')
if (!SELETTORI.length) { console.error('serve --selettori=".card,.container"'); process.exit(2) }
let errori = 0
let immaginiVuote = 0
// Un'immagine che resta a 0x0 falsa le misure di impaginazione: la sonda si
// rifiuta, e questo interruttore serve solo a dire «lo so» per iscritto.
const CONSENTI_VUOTE = process.argv.includes('--consenti-immagini-vuote')
const artefattiWrap = []

const daTsv = readFileSync(join(ROOT, 'scratchpad', 'pagine.tsv'), 'utf8').trim().split('\n').map(r => r.split('\t'))
const chiestePagine = arg('pagine', '') ? arg('pagine', '').split(',') : []
const chiesteVetrine = arg('vetrine', '') ? arg('vetrine', '').split(',') : []
const chiestiProvini = arg('provini', '') ? arg('provini', '').split(',') : []

// I PROVINI della vetrina non sono pagine: sono frammenti in /docs/includes/code/,
// che il kit mostra dentro un iframe (docs/viewer/iframe-viewer.shtml). Quel viewer
// li sceglie con un condizionale sulla QUERY_STRING, che il nostro renderer SSI non
// valuta; qui si costruisce la stessa pagina senza quel condizionale — stesse
// risorse, stesso contenitore — e la si rende con lo stesso ssi_inline.
const catalogo = existsSync(join(ROOT, 'scratchpad', 'vetrine.tsv'))
  ? readFileSync(join(ROOT, 'scratchpad', 'vetrine.tsv'), 'utf8').trim().split('\n').slice(1).map(r => r.split('\t'))
  : []
const involucro = (incs) => `<!DOCTYPE html>
<html lang="it">
<head>
<!--#set var="core_resources" value="on" -->
<!--#set var="swiper_resources" value="on" -->
<!--#set var="masonry_resources" value="on" -->
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
<title>provino</title>
</head>
<body>
<main><div class="p-3 p-md-4"><div class="container">
${incs.map(i => `<!--#include virtual="${i}" -->`).join('\n')}
</div></div></main>
<!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
</body>
</html>
`
const bersagliProvini = []
for (const p of chiestiProvini) {
  // si accetta sia l'include-id (uibutton0001) sia il nome del file del frammento
  const righe = catalogo.filter(r => r[1] === p || r[2].endsWith(`/${p}.html`) || r[2].endsWith(`/${p}`))
  if (!righe.length) { console.error(`provino sconosciuto: ${p} (cerca in scratchpad/vetrine.tsv)`); errori++; continue }
  const wrap = `__wrap_${p.replace(/[^a-z0-9]/gi, '_')}.shtml`
  writeFileSync(join(KIT, wrap), involucro(righe.map(r => r[2])))
  artefattiWrap.push(join(KIT, wrap))
  bersagliProvini.push([p, `/${wrap}`])
}

const bersagli = [
  ...daTsv.filter(([n]) => chiestePagine.includes(n)),
  ...chiesteVetrine.map(v => [v, `/docs/${v.replace(/\.shtml$/, '')}.shtml`]),
  ...bersagliProvini,
]
if (!bersagli.length) { console.error('serve --pagine=… , --vetrine=… oppure --provini=…'); process.exit(2) }

const { chromium } = await import('playwright-core')
const srv = spawn('python3', ['-m', 'http.server', String(PORTA)], { cwd: KIT, stdio: 'ignore' })
await new Promise(r => setTimeout(r, 800))
const b = await chromium.launch({ executablePath: trovaChromium() })
const righe = []
const artefatti = [...artefattiWrap]

try {
  for (const [nome, path] of bersagli) {
    const file = `__misura_${nome.replace(/[^a-z0-9]/gi, '_')}.html`
    try { execFileSync('node', [join(ROOT, 'tools', 'ssi_inline.mjs'), path, file], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] }) }
    catch (e) { console.error(`${nome}: ssi_inline: ${e.message}`); errori++; continue }
    artefatti.push(join(KIT, file))

    for (const L of LARG) for (const TEMA of TEMI) {
      const pg = await b.newPage({ viewport: { width: L, height: 1000 }, deviceScaleFactor: 1 })
      try {
        await preparaPagina(pg)
        await pg.goto(`http://localhost:${PORTA}/${file}`, { waitUntil: 'networkidle', timeout: 45000 })
        // LE IMMAGINI A 0x0 NON SI IGNORANO. Qui il valore di ritorno veniva
        // buttato: una pagina con le foto mancanti restituiva comunque numeri dal
        // DOM, e sotto lg l'altezza dell'immagine E' l'altezza del blocco (misurato
        // il 17/09 sull'intro boxed: `.img-module` 25.64 invece della foto). Ora
        // si conta e si rifiuta, salvo `--consenti-immagini-vuote`.
        const vuote = await attendiImmagini(pg)
        if (vuote.length) {
          immaginiVuote += vuote.length
          process.stderr.write(`  ⚠ ${nome}@${L}/${TEMA}: ${vuote.length} immagini a 0x0: ${vuote.slice(0, 3).join(', ')}\n`)
        }
        await pg.evaluate(() => document.fonts && document.fonts.ready)
        // i caroselli vanno fermati PRIMA di spegnere le transizioni, se no restano a metà corsa
        await pg.evaluate(async () => {
          const els = [...document.querySelectorAll('.swiper')].filter(e => e.swiper)
          const attesa = ms => new Promise(r => setTimeout(r, ms))
          for (let giro = 0; giro < 6 && els.length; giro++) {
            for (const e of els) { try { e.swiper.autoplay && e.swiper.autoplay.stop(); e.swiper.slideTo(0, 0, false) } catch (_) {} }
            await attesa(300)
            if (els.every(e => e.swiper.activeIndex === 0 || (e.swiper.params.loop && e.swiper.realIndex === 0))) break
          }
        })
        await pg.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' })
        if (TEMA !== 'light') await pg.evaluate(t => document.documentElement.setAttribute('data-bs-theme', t), TEMA)
        if (SCORRI > 0) {
          await pg.evaluate(y => window.scrollTo(0, y), SCORRI)
          await pg.waitForTimeout(600)   // lo sticky del kit reagisce su scroll, non subito
          if (RISALI > 0) {
            await pg.evaluate(y => window.scrollTo(0, y), Math.max(0, SCORRI - RISALI))
            await pg.waitForTimeout(600)
          }
        }
        if (PRIMA) {
          await pg.evaluate(codice => { (0, eval)(codice) }, PRIMA)
          await pg.waitForTimeout(800)
        }
        await pg.waitForTimeout(400)

        const misure =await pg.evaluate(({ SELETTORI, STILI, MAX }) => {
          const n4 = x => Math.round(x * 10000) / 10000
          const fuori = []
          const tagli = []
          // Uno pseudo-elemento non ha un riquadro da chiedere al DOM: si scrive
          // `.sel::before`, si interroga l'host e si ricompone la scatola dal
          // calcolato (content + padding + bordo), perché è lì che il kit mette
          // pallini, tracce e separatori.
          const px = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0 }
          for (const sel of SELETTORI) {
            const mp = sel.match(/^(.*?)::(before|after)$/)
            const selHost = mp ? mp[1].trim() : sel
            const pseudo = mp ? '::' + mp[2] : null
            let els = []
            try { els = [...document.querySelectorAll(selHost)] } catch (e) { fuori.push({ sel, errore: 'selettore non valido' }); continue }
            if (!els.length) { fuori.push({ sel, errore: 'nessun elemento' }); continue }
            if (els.length > MAX) tagli.push(`${sel}: ${els.length} elementi, misurati ${MAX}`)
            els.slice(0, MAX).forEach((el, i) => {
              const r = el.getBoundingClientRect()
              const cs = getComputedStyle(el, pseudo)
              const stili = {}
              for (const s of STILI) stili[s] = cs.getPropertyValue(s).trim()
              let w, h, x, y
              if (pseudo) {
                if (cs.content === 'none') { fuori.push({ sel, i, errore: 'pseudo assente' }); return }
                const bw = px(cs.borderLeftWidth) + px(cs.borderRightWidth) + px(cs.paddingLeft) + px(cs.paddingRight)
                const bh = px(cs.borderTopWidth) + px(cs.borderBottomWidth) + px(cs.paddingTop) + px(cs.paddingBottom)
                w = n4(px(cs.width) + (cs.boxSizing === 'border-box' ? 0 : bw))
                h = n4(px(cs.height) + (cs.boxSizing === 'border-box' ? 0 : bh))
                // `left`/`top` di uno pseudo assoluto sono relativi all'host
                x = cs.left === 'auto' ? n4(r.left) : n4(r.left + px(cs.left))
                y = cs.top === 'auto' ? n4(r.top + window.scrollY) : n4(r.top + window.scrollY + px(cs.top))
              } else {
                w = n4(r.width); h = n4(r.height); x = n4(r.left); y = n4(r.top + window.scrollY)
              }
              fuori.push({
                sel, i,
                cls: (el.className || '').toString().replace(/\s+/g, ' ').trim().slice(0, 80),
                w, h, x, y,
                ...stili,
              })
            })
          }
          return { fuori, tagli }
        }, { SELETTORI, STILI, MAX })

        for (const t of misure.tagli) console.error(`⚠ tetto --max a ${nome} @${L}: ${t}`)
        for (const m of misure.fuori) righe.push({ pagina: nome, larghezza: L, tema: TEMA, scroll: RISALI ? `${SCORRI}-${RISALI}` : SCORRI, ...m })
      } catch (e) {
        righe.push({ pagina: nome, larghezza: L, tema: TEMA, errore: e.message })
        errori++
      }
      await pg.close()
    }
  }
} finally {
  await b.close(); srv.kill()
  for (const f of artefatti) if (existsSync(f)) unlinkSync(f)
}

const colonne = ['pagina', 'larghezza', 'tema', 'scroll', 'sel', 'i', 'cls', 'w', 'h', 'x', 'y', ...STILI, 'errore']
const tsv = [colonne.join('\t'), ...righe.map(r => colonne.map(c => (r[c] ?? '')).join('\t'))].join('\n') + '\n'
process.stdout.write(tsv)
if (OUT) { mkdirSync(join(ROOT, OUT, '..'), { recursive: true }); writeFileSync(join(ROOT, OUT), tsv) }
console.error(`\n${righe.length} righe, ${errori} errori, ${immaginiVuote} immagini a 0x0`)
if (immaginiVuote && !CONSENTI_VUOTE) {
  console.error('immagini a 0x0: le misure di impaginazione non valgono. Ripetere con le rotte dei segnaposto attive, o --consenti-immagini-vuote per accettarle.')
  process.exit(1)
}
if (errori) process.exit(1)
