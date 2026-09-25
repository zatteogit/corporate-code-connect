// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=3866-39417
// source=html kit/dist/pages/sub-investitori.shtml (fascia 3: segnaposto del grafico in `.content.content-pills`)
// component=mod-infografica
//
// Il kit non ha un modulo equivalente: il widget del titolo PST (`.atom-PST-card`: prezzo, ISIN,
// grafico, variazione, periodi) in produzione è un iframe di terzi, e nel kit al suo posto c'è
// solo `bg-placeholder-chart.png` fra due `<br />` (v. DIFFERENZE-PRODUZIONE.md, «Widget del
// titolo PST»). Si scrive quel segnaposto, con l'intestazione e la CTA del modulo Figma sopra e
// sotto nella griglia delle fasce del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `Property 1` ha un'opzione sola (`Default`): nessuna classe da scrivere.
// `.atom-PST-card` non ha un template né un markup del kit: è il segnaposto qui sotto.

const heading = instance.findInstance('comp-intestazione-fascia')
const headingCode = heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''

// La CTA del modulo è l'`.atom-button` diretta (i periodi 1G…5A stanno dentro `.atom-PST-card`).
const button = instance.findInstance('.atom-button')
const buttonCode = button && button.type === 'INSTANCE' ? button.executeTemplate().example : ''

export default {
  example: figma.code`
<section class="section">
  <div class="section-wrap">
    <div class="container">
      <div class="row g-4">
        <div class="col-12">
          ${headingCode}
        </div>
        <div class="col-12">
          <div class="content content-pills">
            <br />
            <div class="text-center">
              <img src="/dist/assets/core/images/generic/bg-placeholder-chart.png" alt="chart lorem ipsum sic dolor 01" style="opacity: 0.1;" class="img-fluid">
            </div>
            <br />
          </div>
        </div>
        <div class="col-12">
          <div class="btn-container btn-container-center">${buttonCode}</div>
        </div>
      </div>
    </div>
  </div>
</section>`,
  id: 'mod-infografica',
  metadata: { nestable: false },
}
