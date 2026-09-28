// url=https://www.figma.com/design/QWgXy1MfSjIrA8SHMT6Snk/UI-Library---Corporate?node-id=18521-61
// source=posteitaliane.it (TrustArc, `#truste-consent-track`); nel kit solo il link del footer (footer-section-extra.html)
// component=utility-cookie-banner
//
// Il banner dei cookie non è del kit e non si scrive a mano: lo inietta TrustArc sopra la pagina, coi propri stili.
// Il template lo dice, e dà l'unico markup che la pagina porta davvero: il link «Preferenze Cookie» del footer del kit,
// che riapre le preferenze. `layout` (stacked sotto 480, inline da 480) lo decide TrustArc, non la pagina: non si scrive.
import figma from 'figma'

export default {
  example: figma.code`<!-- Banner dei cookie: lo inserisce TrustArc (#truste-consent-track), non va scritto nella pagina. -->
<!-- Nel footer del kit, il link che riapre le preferenze: -->
<li><a class="d-block" href="#" title="Preferenze Cookie">Preferenze Cookie</a></li>`,
  id: 'utility-cookie-banner',
  metadata: { nestable: false },
}
