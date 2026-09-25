// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7868-153607
// source=html kit/docs/includes/code/code-html-ui-paths-pagination.html (vetrina: docs/ui-paths.shtml)
// component=comp-navigazione-pager
//
// La paginazione del kit: `ul.pagination` di `btn-cta btn-sm` dentro `li.page-item`. Lo slot `row`
// (le pagine) sta dentro la `ul` e rende i suoi `.atom-button`; nel kit ogni pagina è un
// `li.page-item` con `btn btn-cta btn-sm`. Frecce (`.atom-rail-controls`, senza template) e coda
// «… / ultima» (fuori dallo slot, senza proprietà) sono il markup del kit.
import figma from 'figma'

const instance = figma.selectedInstance

// `type` ha una sola opzione: nessuna classe.
const type = instance.getEnum('type', { default: '' })
const hasArrows = instance.getBoolean('has-arrows')
const hasHeadings = instance.getBoolean('has-headings')
const pages = instance.getSlot('row')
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
    </li>` : ''}
    ${pages}
    <li class="page-item"><a class="btn btn-cta btn-sm btn-tertiary" href="#">...</a></li>
    <li class="page-item"><a class="btn btn-cta btn-sm btn-tertiary" href="#">51</a></li>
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
