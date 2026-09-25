// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=7868-153607
// source=html kit/docs/includes/code/code-html-ui-paths-pagination.html (vetrina: docs/ui-paths.shtml)
// component=comp-navigazione-pager
//
// La paginazione del kit: `ul.pagination` di `btn-cta btn-sm` dentro `li.page-item`. Le pagine sono le istanze di
// `.atom-page-item` dello slot `row`: ognuna scrive il suo `li.page-item` (la corrente `li.active` + `span.btn-primary`,
// le altre `a.btn-tertiary`). Le frecce sono due `.atom-button` `secondary` tondi (indietro disabilitata).
import figma from 'figma'

const instance = figma.selectedInstance

// `type` ha una sola opzione: nessuna classe.
const type = instance.getEnum('type', { default: '' })
const hasArrows = instance.getBoolean('has-arrows')
// `row` (SLOT) non si interpola intero (usciva come JSX): le pagine si leggono istanza per istanza.
const pages = instance
  .findConnectedInstances((n) => n.codeConnectId() === 'atom-page-item')
  .map((p) => (p.type === 'INSTANCE' ? figma.code`
    ${p.executeTemplate().example}`.sections : []))
  .flat()

export default {
  example: figma.code`<nav aria-label="Page navigation">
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
