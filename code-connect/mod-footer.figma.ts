// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=4429-57031
// source=html kit/dist/pages/index.shtml (footer: include footer/footer-section-info.html e footer/footer-section-extra.html)
// component=mod-footer
//
// Il `footer#footer` delle pagine del kit: la section info e la section extra, dai template di
// comp-footer-main e comp-footer-bottom. `has-info` spegne la section info.
import figma from 'figma'

const instance = figma.selectedInstance

const hasInfo = instance.getBoolean('has-info')
// `variant` si riflette già sulle istanze annidate (comp-footer-main `variant=mini`): nessuna classe qui.
const variant = instance.getEnum('variant', { default: '', mini: '' })

const info = instance.findConnectedInstance('comp-footer-main')
const extra = instance.findConnectedInstance('comp-footer-bottom')

export default {
  example: figma.code`<footer id="footer"${variant}>
  ${hasInfo && info && info.type === 'INSTANCE' ? info.executeTemplate().example : ''}
  ${extra && extra.type === 'INSTANCE' ? extra.executeTemplate().example : ''}
</footer>`,
  id: 'mod-footer',
  metadata: { nestable: false },
}
