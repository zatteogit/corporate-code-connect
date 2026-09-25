// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4408-11912
// source=html kit/docs/includes/code/code-html-ui-button.html
// component=.atom-button
//
// Markup da code-html-ui-button{,-sm,-icon,-cta}.html. I valori delle varianti sono i selettori del kit: `type` dà la classe `btn-*`,
// `size` dà `btn-sm` (il default del kit non ha classe), `state=disabled` dà
// l'attributo, `icon-only=true` è il tondo `btn-cta` del kit, `icon-only=text` lo stesso tondo con un'etichetta. Con un'icona e
// l'etichetta il kit aggiunge `btn-icon`; l'icona iniziale sta prima del testo,
// la finale dopo (come «Approfondisci» nei caroselli). Il nome dell'icona si legge dal
// layer dell'istanza d'icona annidata (`base/001b-arrow-forward-m` → `#001b-arrow-forward-m`: gli id
// dello sprite coincidono coi nomi della library), non da `getInstanceSwap('icon-type').name`, che non si
// risolve (l'icona usciva sempre 001b). Il tag segue il kit: `<a>` con etichetta, `<button>` per il tondo senza etichetta.
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('type', {
  primary: 'btn-primary',
  'primary-accent': 'btn-primary-accent',
  'primary-basic': 'btn-primary-basic',
  secondary: 'btn-secondary',
  tertiary: 'btn-tertiary',
  link: 'btn-link',
})

// Nel kit la taglia grande è il default e non porta classe; la piccola è `btn-sm`.
const size = instance.getEnum('size', { default: '', sm: ' btn-sm' })

// `hover` è uno stato CSS (`:hover`), non ha markup.
const disabled = instance.getEnum('state', { default: false, hover: false, disabled: true })

const iconOnly = instance.getEnum('icon-only', { false: false, true: true, text: false })
// `icon-only=text` è il tondo con testo del kit (`btn-cta btn-sm` col numero, la paginazione di ui-paths).
const textRound = instance.getEnum('icon-only', { false: false, true: false, text: true })

const leading = instance.getBoolean('has-leading-icon')
const trailing = instance.getBoolean('has-trailing-icon')
const showLabel = instance.getBoolean('show-label')
const label = instance.getString('label')

// `icon-type` non si legge direttamente: governa i due layer d'icona, da cui si prende il nome.
const ICONA = /^(base|dettaglio|icon-inline|illustrazione|pilastri)\//
function cercaIcona(n: any, prof: number): string | undefined {
  if (!n || !n.children || prof > 4) return undefined
  for (const c of n.children) {
    if (c && c.type === 'INSTANCE' && ICONA.test(c.name)) return c.name
  }
  for (const c of n.children) {
    if (c && c.type === 'INSTANCE') {
      const r = cercaIcona(c, prof + 1)
      if (r) return r
    }
  }
  return undefined
}
// Le icone vengono dalla library esterna, che ha un Code Connect suo (percorsi di Poste.it): per il runtime sono
// istanze connesse e non layer, quindi il nome dello sprite si legge dal loro snippet (`#001b-arrow-forward-m`).
function daSnippet(): string | undefined {
  for (const c of instance.findConnectedInstances(() => true, { traverseInstances: true })) {
    if (!c || c.type !== 'INSTANCE') continue
    const ex = c.executeTemplate().example as any[]
    const codice = ex.map((x) => (x && typeof x.code === 'string' ? x.code : '')).join('')
    const m = codice.match(/#(\d{3}[a-z]?-[\w-]+)/)
    if (m) return 'x/' + m[1]
  }
  return undefined
}
const trovate = instance.findLayers((l) => l.type === 'INSTANCE' && ICONA.test(l.name), { traverseInstances: true })
const scambio = instance.getInstanceSwap('icon-type')
const nomeIcona =
  daSnippet() ||
  (trovate[0] && trovate[0].type === 'INSTANCE' ? trovate[0].name : undefined) ||
  cercaIcona(instance, 0) ||
  (scambio && scambio.type === 'INSTANCE' && ICONA.test(scambio.name) ? scambio.name : undefined)
const iconName = nomeIcona ? nomeIcona.split('/').pop() : '001b-arrow-forward-m'

const icon = figma.code`<span class="icon">
        <svg focusable="false">
            <title>${label}</title>
            <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#${iconName}" href="/dist/assets/core/images/iconset/sprite.svg#${iconName}"></use>
        </svg>
    </span>`

const withIcon = !iconOnly && !textRound && (leading || trailing)
const shape = iconOnly || textRound ? ' btn-cta' : withIcon ? ' btn-icon' : ''
const text = textRound ? label : !iconOnly && showLabel ? label : ''

// Tag, come nel kit: con un'etichetta è una CTA che porta altrove (`<a href title>`, 40 casi contro 18 nelle pagine),
// il tondo senza etichetta è un controllo (`<button type="button">`: frecce, play, chiusura). Il tondo con testo della
// paginazione è un link. Da disabilitato il link prende `disabled` e `aria-disabled` come la paginazione del kit.
const isLink = textRound || (!iconOnly && showLabel)
const inner = figma.code`${iconOnly || (!textRound && leading) ? icon : ''}${text}${!iconOnly && !textRound && trailing ? icon : ''}`

export default {
  example: isLink
    ? figma.code`<a href="#" title="${label}" class="btn${shape}${size} ${type}${disabled ? ' disabled" aria-disabled="true' : ''}">
    ${inner}
</a>`
    : figma.code`<button type="button" class="btn${shape}${size} ${type}"${disabled ? ' disabled="disabled"' : ''}>
    ${inner}
</button>`,
  id: 'atom-button',
  metadata: { nestable: true },
}
