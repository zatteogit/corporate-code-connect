// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7868-153607
// source=html kit/docs/includes/code/code-html-ui-paths-pagination.html (vetrina: docs/ui-paths.shtml)
// component=comp-navigazione-pager
//
// La paginazione del kit: `ul.pagination` di `btn-cta btn-sm` dentro `li.page-item`. Le pagine sono i
// `.atom-button` dello slot `row` più i due della coda («…» e l'ultima, fuori dallo slot): di ciascuno si
// leggono etichetta e tipo, e si scrive il `li.page-item` del kit (`.atom-button` non ha ancora la forma
// «tondo con testo» `btn-cta`, quindi il suo template non si usa qui). `type=primary` è la pagina attiva
// (`li.active` + `span.btn-primary`), le altre sono `a.btn-tertiary`. Frecce (`.atom-rail-controls`, senza
// template) sono il markup del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `type` ha una sola opzione: nessuna classe.
const type = instance.getEnum('type', { default: '' })
const hasArrows = instance.getBoolean('has-arrows')
const hasHeadings = instance.getBoolean('has-headings')
// `row` (SLOT) non si interpola intero (usciva come JSX): le pagine si leggono bottone per bottone.
const bottoni = instance.findConnectedInstances((n) => n.codeConnectId() === 'atom-button')
const pages = bottoni
  .map((b) => {
    if (b.type !== 'INSTANCE') return []
    const n = b.getString('label')
    const attiva = b.getEnum('type', {
      primary: true,
      'primary-accent': false,
      'primary-basic': false,
      secondary: false,
      tertiary: false,
      link: false,
    })
    return (attiva
      ? figma.code`
    <li class="page-item active" aria-current="page"><span class="btn btn-cta btn-sm btn-primary">${n}</span></li>`
      : figma.code`
    <li class="page-item"><a class="btn btn-cta btn-sm btn-tertiary" href="#">${n}</a></li>`).sections
  })
  .flat()
const heading = instance.findConnectedInstance('comp-intestazione-fascia')

export default {
  example: figma.code`${hasHeadings && heading && heading.type === 'INSTANCE' ? heading.executeTemplate().example : ''}
<nav aria-label="Page navigation">
  <ul class="pagination gap-1 gap-md-2 justify-content-center${type}">
    ${hasArrows ? figma.code`<li class="page-item disabled">
      <span class="btn btn-cta btn-sm btn-secondary disabled">
        <span class="icon">
          <svg focusable="false">
            <title>Pagina precedente</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m" href="/dist/assets/core/images/iconset/sprite.svg#001a-arrow-back-m"></use>
          </svg>
        </span>
      </span>
    </li>` : ''}${pages}
    ${hasArrows ? figma.code`<li class="page-item">
      <a class="btn btn-cta btn-sm btn-secondary" href="#">
        <span class="icon">
          <svg focusable="false">
            <title>Pagina successiva</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m" href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
          </svg>
        </span>
      </a>
    </li>` : ''}
  </ul>
</nav>`,
  id: 'comp-navigazione-pager',
  metadata: { nestable: true },
}
