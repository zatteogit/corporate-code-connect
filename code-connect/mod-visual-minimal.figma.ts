// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4362-186591
// source=html kit/docs/includes/code/code-html-ui-visual-object.html (single) · code-html-ui-visual-object-multi.html (double, triple)
// component=mod-visual-minimal
//
// `type=single` è il `.visual.mode-minimal` del kit (un pannello con `.container` dentro); `double` e `triple`
// sono i due provini della vetrina multi: `.visual.mode-multi` con due `col-md-6` (classe senza CSS nel kit,
// rende come `.visual`) e `.visual` con tre `col-xl-4`. Nei due multipli ogni pannello è una
// .atom-visual-multiple-element: titolo, CTA e velo si leggono lì (`show-text`, `show-CTA`, `overlay`). Il velo
// chiaro (`overlay=light`, nel kit il secondo pannello del `triple`, `visual-object-multi.html:77-82`) scrive
// `data-pi-overlay="light"` senza tema sul pannello, `data-bs-theme="light"` sul `visual-wrap` del titolo e
// `"dark"` su quello della CTA.
//
// `text-cols` (12 · 9 · 7 · 6) non si legge: è la colonna di testo del `single` nella banda in cui l'istanza sta,
// guidata dalla variabile `mod-visual/minimal/text-cols` (CODA 4.388). Nel markup la colonna porta sempre tutte e
// quattro le classi, `col-12 col-md-9 col-lg-7 col-xl-6`, e la banda la sceglie il browser.
import figma from 'figma'

const instance = figma.selectedInstance

const tipo = instance.getEnum('type', { single: 'single', double: 'double', triple: 'triple' })
// `has-CTA` governa il bottone del solo `single`; nei multipli lo governa `show-CTA` di ogni pannello.
const conCTA = instance.getBoolean('has-CTA')

function bottoneDi(h: any) {
  const b = h && h.type === 'INSTANCE' ? h.findInstance('.atom-button') : null
  return b && b.type === 'INSTANCE' ? b.executeTemplate().example : ''
}
function testoDi(h: any) {
  const t = h && h.type === 'INSTANCE' ? h.findText('title') : null
  return t && t.type === 'TEXT' ? t.textContent : ''
}

// --- single
const titoloSingolo = testoDi(instance)
const ctaSingolo = conCTA ? bottoneDi(instance) : ''

// --- double / triple: le proprietà sono della .atom-visual-multiple-element annidata, non di questo modulo.
const PROP_TESTO = 'show-text'
const PROP_CTA = 'show-CTA'
const pannelli = instance.findLayers((l) => l.type === 'INSTANCE' && l.name === '.atom-visual-multiple-element')

const vero = (v: unknown) => v === true || v === 'true'

function pannello(i: number, colonna: string, sfondo: string) {
  const p = pannelli[i]
  if (!p || p.type !== 'INSTANCE') return ''
  const chiaro = p.getPropertyValue('overlay') === 'light'
  const conTesto = vero(p.getPropertyValue(PROP_TESTO))
  const conBottone = vero(p.getPropertyValue(PROP_CTA))
  return figma.code`
          <div class="${colonna}">
            ${chiaro
              ? figma.code`<div class="visual-object visual-overlay" data-pi-overlay="light" style="background-image: url(${sfondo});">`
              : figma.code`<div class="visual-object visual-overlay" data-pi-overlay="dark" style="background-image: url(${sfondo});" data-bs-theme="dark">`}
              <div class="visual-body">${conTesto ? figma.code`
                <div class="visual-wrap"${chiaro ? ' data-bs-theme="light"' : ''}>
                  <h2 class="visual-title h2 fw-semibold">${testoDi(p)}</h2>
                </div>` : ''}${conBottone ? figma.code`
                <div class="visual-wrap"${chiaro ? ' data-bs-theme="dark"' : ''}>
                  <div class="btn-container mb-3">
                    ${bottoneDi(p)}
                  </div>
                </div>` : ''}
              </div>
            </div>
          </div>`
}

const single = figma.code`<section class="section section-visual">
  <div class="section-wrap">
    <div class="visual mode-minimal">
      <div class="row g-0">
        <div class="col-12">
          <div class="visual-object visual-overlay" data-pi-overlay="dark" style="background-image: url(https://picsum.photos/id/883/1728/400);" data-bs-theme="dark">
            <div class="visual-body">
              <div class="container">
                <div class="row">
                  <div class="col-12 col-md-9 col-lg-7 col-xl-6">
                    <div class="visual-wrap">
                      <h2 class="visual-title h2 fw-semibold">${titoloSingolo}</h2>
                    </div>${ctaSingolo ? figma.code`
                    <div class="visual-wrap">
                      <div class="btn-container mb-3">
                        ${ctaSingolo}
                      </div>
                    </div>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`

const double = figma.code`<section class="section section-visual">
    <div class="section-wrap">
      <div class="visual mode-multi">
        <div class="row g-0">${pannello(0, 'col-12 col-md-6', 'https://picsum.photos/id/883/864/400')}${pannello(1, 'col-12 col-md-6', 'https://picsum.photos/id/919/864/400')}
        </div>
      </div>
    </div>
</section>`

const triple = figma.code`<section class="section section-visual">
    <div class="section-wrap">
      <div class="visual">
        <div class="row g-0">${pannello(0, 'col-12 col-md-6 col-xl-4', 'https://picsum.photos/id/883/864/400')}${pannello(1, 'col-12 col-md-6 col-xl-4', 'https://picsum.photos/id/678/864/400')}${pannello(2, 'col-12 col-xl-4', 'https://picsum.photos/id/919/864/400')}
        </div>
      </div>
    </div>
</section>`

export default {
  example: tipo === 'double' ? double : tipo === 'triple' ? triple : single,
  id: 'mod-visual-minimal',
  metadata: { nestable: false },
}
