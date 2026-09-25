// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18353-91475
// source=html kit/docs/includes/code/code-html-ui-content-blockquote.html
// component=comp-blockquote
//
// `figure > blockquote.blockquote + figcaption.blockquote-footer > cite`, come nel kit. L'icona delle
// virgolette (`icon-blockquote.svg`) è uno sfondo CSS del `.blockquote`, non markup: non si scrive.
import figma from 'figma'

const instance = figma.selectedInstance

const quote = instance.getString('quote')
const author = instance.getString('author')

export default {
  example: figma.code`<figure class="text-start">
    <blockquote class="blockquote">
        <p>${quote}</p>
    </blockquote>
    <figcaption class="blockquote-footer">
        <cite title="${author}">${author}</cite>
    </figcaption>
</figure>`,
  id: 'comp-blockquote',
  metadata: { nestable: true },
}
