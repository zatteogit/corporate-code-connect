// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7127-16334
// source=html kit/docs/includes/code/code-html-ui-visual-object.html (il più vicino: il kit non ha un visual con badge)
// component=mod-visual-accent
//
// ⚠ Senza àncora nel kit (CODA 4.14): nessun badge sopra un `.visual` esiste in `dist/` né in `docs/`. Si rende
// il `.visual.mode-minimal` della vetrina, con titolo, CTA e badge letti dalla .atom-visual-accent-element
// annidata (`Text`, `has-CTA`, `has-badge`); il badge va in un `.visual-wrap` suo, sopra il titolo.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` esclusa: ha la sola opzione `Default`, nessuna classe.

// Le proprietà sono della .atom-visual-accent-element, non di questo modulo.
const PROP_TESTO = 'Text'
const PROP_CTA = 'has-CTA'
const PROP_BADGE = 'has-badge'

const el = instance.findInstance('.atom-visual-accent-element')
const ok = el && el.type === 'INSTANCE'
const titolo = ok ? el.getPropertyValue(PROP_TESTO) : ''
const vero = (v: unknown) => v === true || v === 'true'
const conCTA = ok ? vero(el.getPropertyValue(PROP_CTA)) : false
const conBadge = ok ? vero(el.getPropertyValue(PROP_BADGE)) : false

const b = ok ? el.findInstance('.atom-button') : null
const cta = b && b.type === 'INSTANCE' ? b.executeTemplate().example : ''
const bd = ok ? el.findInstance('.atom-badge') : null
const badge = bd && bd.type === 'INSTANCE' ? bd.executeTemplate().example : ''

export default {
  example: figma.code`<section class="section section-visual">
  <div class="section-wrap">
    <div class="visual mode-minimal">
      <div class="row g-0">
        <div class="col-12">
          <div class="visual-object visual-overlay" data-pi-overlay="dark" style="background-image: url(https://picsum.photos/id/883/1728/400);" data-bs-theme="dark">
            <div class="visual-body">
              <div class="container">
                <div class="row">
                  <div class="col-12 col-md-9 col-lg-7 col-xl-6">${conBadge ? figma.code`
                    <div class="visual-wrap">
                      ${badge}
                    </div>` : ''}
                    <div class="visual-wrap">
                      <h2 class="visual-title h2 fw-semibold">${typeof titolo === 'string' ? titolo : ''}</h2>
                    </div>${conCTA ? figma.code`
                    <div class="visual-wrap">
                      <div class="btn-container mb-3">
                        ${cta}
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
</section>`,
  id: 'mod-visual-accent',
  metadata: { nestable: false },
}
