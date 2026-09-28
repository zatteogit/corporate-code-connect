// HOVER VERO — lo stato `:hover` non si simula con `--prima`: lo decide il puntatore.
//
// Nato il 26/09 (CODA 4.229): il CSS della barra federata dichiara il blu al passaggio, ma con un selettore a
// discendente (`.fedbar-object :hover`) che nel markup della produzione non colpisce il testo. Leggere il CSS
// diceva «blu», il DOM con il mouse sopra dice «resta nero». Questa sonda muove il mouse sull'elemento e
// rilegge colore, riempimento e decorazione dell'elemento e dei suoi discendenti, prima e durante l'hover.
//
// USO:  node tools/gate/hover.mjs --url=https://www.posteitaliane.it/ --selettore='header a.pi-targetarea' \
//         [--larghezza=1024] [--punto=centro|sinistra|destra] [--i=0]
// oppure, per una pagina del kit: --kit=index (la risolve con ssi_inline e la serve in locale, come le altre sonde).
//
// Non clicca niente e non manda niente al sito: muove soltanto il puntatore.
import { existsSync } from 'node:fs'
import { execSync, spawn } from 'node:child_process'
import { join } from 'node:path'
import { trovaChromium } from './chromium.mjs'

const arg = (k, d) => { const a = process.argv.find(x => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d }
const ROOT = new URL('../..', import.meta.url).pathname
const SEL = arg('selettore', '')
const L = Number(arg('larghezza', 1024))
const PUNTO = arg('punto', 'centro')
const I = Number(arg('i', 0))
let URL_ = arg('url', '')
const KIT = arg('kit', '')
if (!SEL || (!URL_ && !KIT)) { console.error('servono --selettore e --url oppure --kit'); process.exit(2) }

// stessa CA appuntata di prod.mjs: si accetta solo la chiave del proxy, il resto resta verificato
function bandiereCa() {
  const ca = '/root/.ccr/agent-proxy-ca.crt'
  if (!existsSync(ca)) return []
  const spki = execSync(`openssl x509 -in ${ca} -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | openssl enc -base64`).toString().trim()
  return [`--ignore-certificate-errors-spki-list=${spki}`]
}

let srv = null
if (KIT) {
  const kitDir = join(ROOT, 'html kit')
  execSync(`node ${join(ROOT, 'tools/ssi_inline.mjs')} /dist/pages/${KIT}.shtml __hover-${KIT}.html`, { cwd: ROOT, stdio: 'ignore' })
  const porta = 8700 + Math.floor(Math.random() * 200)
  srv = spawn('python3', ['-m', 'http.server', String(porta), '--bind', '127.0.0.1'], { cwd: kitDir, stdio: 'ignore' })
  await new Promise(r => setTimeout(r, 800))
  URL_ = `http://127.0.0.1:${porta}/__hover-${KIT}.html`
}

const { chromium } = await import('playwright-core')
const b = await chromium.launch({ executablePath: trovaChromium(), args: bandiereCa() })
try {
  const pg = await b.newPage({ viewport: { width: L, height: 900 }, deviceScaleFactor: 1 })
  await pg.goto(URL_, { waitUntil: 'load', timeout: 90000 })
  await pg.waitForTimeout(KIT ? 800 : 3000)
  await pg.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' })
  const el = pg.locator(SEL).nth(I)
  if (!(await el.count())) { console.error('nessun elemento per ' + SEL); process.exit(1) }
  const leggi = () => el.evaluate(e => [e, ...e.querySelectorAll('*')].filter(n => !['path', 'use'].includes(n.tagName.toLowerCase())).map(n => {
    const cs = getComputedStyle(n)
    return `${n === e ? '' : '  '}${n.tagName.toLowerCase()}${n.className && typeof n.className === 'string' ? '.' + n.className.trim().replace(/\s+/g, '.') : ''}` +
      `\tcolor ${cs.color}\tfill ${cs.fill}\tdecoration ${cs.textDecorationLine}\tbg ${cs.backgroundColor}`
  }).join('\n'))
  console.log('— riposo\n' + await leggi())
  const bx = await el.boundingBox()
  const x = PUNTO === 'sinistra' ? bx.x + 4 : PUNTO === 'destra' ? bx.x + bx.width - 4 : bx.x + bx.width / 2
  await pg.mouse.move(x, bx.y + bx.height / 2)
  await pg.waitForTimeout(300)
  console.log(`— hover (${PUNTO}, x ${Math.round(x)})\n` + await leggi())
} finally {
  await b.close()
  if (srv) srv.kill()
  if (KIT) { const f = join(ROOT, 'html kit', `__hover-${KIT}.html`); if (existsSync(f)) execSync(`rm -f "${f}"`) }
}
