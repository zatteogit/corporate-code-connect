// Testi delle anatomie per section (28/09). Per ogni componente: `desc` (classe del kit e a cosa serve), `parts`
// ([{ title, path: [nomi dal root dell'istanza] | find: nome | child: indice fra i figli visibili, text }]); il path []
// è il contenitore. Senza `parts` il motore prende il contenitore e i figli visibili di primo livello. `variant` sceglie
// la variante mostrata, `props` le proprietà dell'istanza d'esempio, `width` la larghezza dell'istanza.
// L'ordine delle chiavi è l'ordine della colonna. I chip delle proprietà non si scrivono: li ricava il motore.
// Niente valori da inspect nei testi (misure, esadecimali, nomi di stile): le misure le mostra la piastra.
const R = { title: 'Contenitore', path: [] };
const root = text => ({ ...R, text });

export const SEZIONI = {
  // ───────────────────────────────────────────── Action
  button: { section: '17941:16840', componenti: {
    '.atom-button': {
      desc: 'Il bottone del kit, `.btn`: azione principale (`primary`), in evidenza (`primary-accent`), secondaria (`secondary`), terziaria e link. Serve a tutti i blocchi che hanno un\'azione.',
      parts: [
        root('`.btn`: l\'altezza è dichiarata nelle due taglie (`size`), non viene dal padding. Con `icon-only` diventa il tondo `.btn-cta`, che il kit usa per frecce, chiusure e riproduzione.'),
        { title: 'Icona', child: 0, text: 'Facoltativa, prima (`has-leading-icon`) o dopo l\'etichetta (`has-trailing-icon`), scelta con `icon-type`. In primary e secondary si mette solo se serve davvero (decisione del 28/09).' },
        { title: 'Etichetta', child: 1, text: 'Una riga sola: il `.btn` non va a capo e un\'etichetta troppo lunga esce dal bordo. Si scrive in `label`; `show-label` la spegne nel tondo.' },
      ] },
  } },

  // ───────────────────────────────────────────── Display
  headings: { section: '18442:86875', componenti: {
    'comp-intestazione-fascia': {
      desc: 'La `.content-heading` del kit: apre ogni section di contenuto, anche quelle dei caroselli.',
      variant: { alignment: 'left' },
      parts: [
        root('`alignment` la centra o la allinea a sinistra; `title-level` porta il titolo da h2 a h3 per le sotto-sezioni.'),
        { title: 'Separatore', path: ['separator'], text: 'La barretta della `.separator`: è un `::after` dentro lo spazio sopra il titolo, non aggiunge altezza. Si spegne con `has-separator`.' },
        { title: 'Testi', path: ['text'], text: 'Didascalia (`.caption`), titolo (`.heading`, peso medio) e testo introduttivo (`.lead`), ognuno con la sua booleana; il testo si scrive in `section-title` e `section-caption`.' },
      ] },
    '.atom-main-headings': {
      desc: 'Il blocco titolo delle intro: h1 della pagina, sottotitolo e fino a due bottoni.',
      width: 720,
      parts: [
        root('Sta dentro le intro (`.atom-intro-boxed-element`, `.atom-intro-photo-element`); non si usa da solo nelle pagine.'),
        { title: 'Titoli', path: ['headings'], text: 'Il titolo dell\'intro è, con la barra a tab, l\'unico testo del kit che cambia dimensione con la banda: lo porta lo stile di testo. Il sottotitolo si spegne con `has-subtitle`.' },
        { title: 'Bottoni', path: ['CTA'], text: '`has-CTA` e `has-2nd-CTA` accendono i due bottoni; a xs vanno a tutta riga come nel kit.' },
      ] },
  } },

  text: { section: '17941:48199', componenti: {
    '.atom-ul': {
      desc: 'L\'elenco puntato della prosa (`ul` dentro `.content`).',
      parts: [
        root('Nessun padding a sinistra: il rientro lo porta l\'elenco del testo, come il `padding-left` della `ul` del kit.'),
        { title: 'Voci', path: ['ul'], text: 'Slot `ul`: una voce per `li`. Un elenco di lunghezza variabile è uno slot, non una serie di testi fissi.' },
      ] },
    'comp-blockquote': {
      desc: 'La citazione del kit: `figure` con `.blockquote` e `.blockquote-footer`.',
      parts: [
        root('Usata nelle foglie (comunicato, Customer Experience) dentro la colonna di testo.'),
        { title: 'Citazione', path: ['blockquote.blockquote'], text: 'Il testo della citazione, in `quote`.' },
        { title: 'Autore', path: ['figcaption.blockquote-footer'], text: '`cite` nel piè della citazione, in `author`. Il trattino del `::before` il kit lo azzera dentro una `figure`.' },
        { title: 'Virgolette', path: ['icon-blockquote.svg'], text: 'L\'SVG `icon-blockquote` del kit, sfondo del blocco: non è un\'icona del set.' },
      ] },
    '.text-block-element': {
      desc: 'Paragrafi di prosa con un bottone facoltativo, nelle cinque forme che il kit dà al `p` di una `.content`.',
      width: 720,
      parts: [
        root('`p-type` sceglie la forma: paragrafo normale, abstract, evidenza, citazione o nota.'),
        { title: 'Paragrafo', child: 0, text: 'La prosa di `.content` non ha interlettera: è il regime «normal» del kit.' },
        { title: 'Bottone', child: 2, text: 'Si accende con `has-CTA`.' },
      ] },
  } },

  labels: { section: '17944:3590', componenti: {
    '.atom-pill': {
      desc: 'Tre etichette del kit in un set: il tag col pallino (`.tag.tag-dot`), il tag pieno (`.tag`) e il livello della briciola.',
      variant: { type: 'tag' },
      parts: [
        root('`type=tag` è `.tag.tag-dot` (l\'unico tag delle dieci pagine), `default` il tag pieno, `crumb` e `crumb-trim` il livello della briciola, intero o accorciato.'),
        { title: 'Pallino', path: ['wrap'], text: 'Solo nel tag col pallino; nella briciola lo stesso posto porta il separatore.' },
        { title: 'Etichetta', path: ['text-wrap'], text: 'Il testo in `label`.' },
      ] },
    '.atom-badge': {
      desc: 'Il cerchio con icona, titolo e link dei pilastri di sostenibilità.',
      parts: [
        root('Composizione a forma fissa: non è in auto-layout.'),
        { title: 'Icona', path: ['icon-pilastri-green.svg'], text: 'Illustrazione inline del kit, non del set di icone.' },
        { title: 'Etichetta', path: ['label'], text: 'In `label`.' },
        { title: 'Link', path: ['link'], text: 'In `link`.' },
      ] },
    '.atom-stock-pill': {
      desc: 'La variazione del titolo in borsa nella card PST.',
      parts: [
        root('`status` sceglie il verde (positiva) o il grigio (negativa) del kit.'),
        { title: 'Valore', find: 'value', text: 'Il numero con segno.' },
      ] },
  } },

  tables: { section: '17941:48195', componenti: {
    'comp-figure-table': {
      desc: 'La tabella del kit dentro la sua `figure`: didascalia, descrizione, tabella che scorre, nota e note a piè.',
      width: 760,
      parts: [
        root('Le parti facoltative si accendono con le booleane (`has-caption`, `has-description`, `has-note`, `has-footnotes`).'),
        { title: 'Didascalia', path: ['figcaption'], text: '`figcaption`, in `caption`.' },
        { title: 'Descrizione', path: ['.figure-description'], text: '`.figure-description`, in `description`.' },
        { title: 'Tabella', path: ['.table-wrap.table-responsive'], text: 'Slot `table` con righe `.atom-table-row`. Quando la tabella scorre il kit mette un filo arancio sul lato che continua: `is-scrolling`.' },
        { title: 'Nota', path: ['.figure-extra.figure-extra-bordered'], text: '`.figure-extra` bordata, in `note`.' },
        { title: 'Note a piè', find: 'footnotes', text: 'Slot `footnotes`: una voce per nota.' },
      ] },
    'x/atom-more': { desc: 'Il bottone «mostra altro» sotto una tabella.', parts: [root('Un contenitore col bottone.'), { title: 'Bottone', child: 0, text: 'Un `.atom-button` link.' }] },
    '.atom-table-cell': {
      desc: 'La cella della tabella del kit: intestazione di colonna, intestazione di riga (piena o chiara) e cella dati.',
      parts: [
        root('`type` sceglie `th` di colonna, `th` di riga, `th` di riga in `tbody-light` o `td`; `striped` la riga alternata. Il bordo è uno solo, condiviso con la cella accanto come nel `border-collapse` del browser.'),
        { title: 'Contenuto', find: 'title', text: 'Testo in `text`, oppure un\'icona (`content=icon`, scelta con `icon`).' },
      ] },
    '.atom-table-row': {
      desc: 'La riga della tabella: uno slot di celle.',
      parts: [root('Le celle si affiancano con un gap negativo di un bordo, così la griglia ha un filo solo.'), { title: 'Celle', path: ['cells'], text: 'Slot `cells`: le larghezze delle colonne stanno sulle celle nel telaio.' }] },
  } },

  data: { section: '17941:48196', componenti: {
    '.atom-PST-card': {
      desc: 'La card del titolo in borsa: valore, variazione, grafico e periodi.',
      parts: [
        root('`breakpoint` la impagina sotto e sopra md.'),
        { title: 'Intestazione', path: ['card-wrap', 'row'], text: 'Nome del titolo e ora dell\'ultimo aggiornamento.' },
        { title: 'Grafico', find: '.atom-PST-graph', text: 'Il grafico è un atomo a sé.' },
        { title: 'Variazione', find: '.atom-stock-pill', text: '`.atom-stock-pill`, verde o grigia.' },
        { title: 'Periodi', find: 'nav', text: 'Bottoni link per il periodo del grafico.' },
      ] },
    '.atom-PST-graph': { desc: 'Il grafico dell\'andamento del titolo nella card PST.', parts: [root('Disegno statico: il kit lo genera via script.')] },
    'icon-inline/000-bar-chart-m': { desc: 'Icona scritta inline nell\'HTML del kit (non è nello sprite): ricreata dall\'SVG.', parts: [root('Si usa come valore di uno scambio d\'icona.')] },
  } },

  cards: { section: '17941:48193', componenti: {
    'comp-card-simple-text': {
      desc: 'La card di solo testo del kit (`.card`): data e tag, titolo, abstract e link.',
      parts: [
        root('`.card`: fondo, ombra e raggio li porta il componente; `elevation=none` toglie l\'ombra, `margin` il respiro sotto, `cta-direction` mette i link in riga.'),
        { title: 'Meta', path: ['top', 'meta'], text: '`.card-date` e tag col pallino nello slot `tag`; si spegne con `has-meta`. Lo stacco fra data e tag comprende lo spazio fra due elementi in linea.' },
        { title: 'Titolo', path: ['body', 'title'], text: '`.card-title`.' },
        { title: 'Abstract', path: ['body', 'abstract'], text: '`.card-text`, facoltativo (`has-abstract`). Il kit non lo tronca: va a capo quante righe servono.' },
        { title: 'Link', path: ['bottom', 'cta-wrap'], text: 'Il `.card-footer` con uno o due link (`has-1st-CTA`, `has-2nd-CTA`).' },
      ] },
    'comp-card-simple-reactive': {
      desc: 'La card con immagine in testa (`.card.card-reactive`).',
      parts: [
        root('`CTA-position=title` fa del titolo il link della card.'),
        { title: 'Immagine', path: ['img'], text: 'La `.picture-wrap`: il rapporto è l\'asse `img-ratio`.' },
        { title: 'Titolo', path: ['row', 'body', 'title'], text: '`.card-title`.' },
        { title: 'Abstract', path: ['row', 'body', 'abstract'], text: '`.card-text`, facoltativo (`has-abstract`).' },
        { title: 'Link', path: ['row', 'bottom'], text: 'Il `.card-footer` con il link.' },
      ] },
    'comp-card-portrait': {
      desc: 'La card ritratto (`.card.card-portrait`): foto verticale con la fascia chiara o la citazione.',
      parts: [
        root('`img-ratio` sceglie il rapporto della foto, `content` la forma: fascia con il bottone in alto, solo il bottone in basso, o citazione.'),
        { title: 'Fascia', path: ['row'], text: 'La fascia chiara sulla foto: il colore è costante nei due temi, come nel kit.' },
        { title: 'Bottone', path: ['row', '.atom-button'], text: 'Il tondo `.btn-cta`; con `content=minimal` scende in basso a destra.' },
        { title: 'Testo', path: ['row', 'text'], text: 'Nome e ruolo (o citazione e autore in `quote`, `author`).' },
      ] },
    'comp-card-picture': {
      desc: 'La card con la foto a misura naturale centrata (`.card-picture`).',
      parts: [
        root('Come la reattiva, ma la foto non si stira.'),
        { title: 'Foto', path: ['picture-wrap'], text: 'La scatola ha altezza fissa e la foto sta al centro alla sua misura: si vede la parte centrale.' },
        { title: 'Testi', path: ['row', 'body'], text: 'Titolo e abstract (`has-abstract`).' },
        { title: 'Link', path: ['row', 'bottom'], text: 'Il `.card-footer`.' },
      ] },
    'comp-card-icon': {
      desc: 'La card con icona (`.card.card-icon`).',
      parts: [
        root('`size` sceglie la forma: grande (titolo h2 e corpo maiuscolo), media (h3 e corsivo) o piccola. La larghezza ha un tetto costante.'),
        { title: 'Icona', path: ['img'], text: 'Scelta con `icon`.' },
        { title: 'Testi', path: ['row', 'body'], text: 'Titolo e corpo.' },
      ] },
    'comp-card-mini': {
      desc: 'La card piccola del menu (`.card-mini`): titolo, testo e link, con icona o foto a lato.',
      parts: [
        root('`variant` sceglie icona o foto col bordo; `show-img` la spegne.'),
        { title: 'Testi', path: ['row', 'body', 'col', 'card-body'], text: 'Titolo in `Title` e testo in `p`.' },
        { title: 'Link', path: ['row', 'body', 'col', 'bottom'], text: 'Resta in fondo alla colonna.' },
      ] },
    'comp-card-link': {
      desc: 'La card di un documento da scaricare: titolo e piè con il link e il peso.',
      parts: [
        root('Il `.card-footer` in riga: link a sinistra, dettaglio a destra.'),
        { title: 'Titolo', path: ['row'], text: '`.card-title`.' },
        { title: 'Link', path: ['bottom', 'column-1'], text: 'Slot `column-1`.' },
        { title: 'Dettaglio', path: ['bottom', 'column-2'], text: 'Slot `column-2` (peso, formato).' },
      ] },
    '.atom-card-overlay': {
      desc: 'La card sovrapposta alla foto dell\'intro: logo, testo e freccia.',
      parts: [
        root('Sta sopra la foto dell\'intro fotografica da md in su (`has-card-overlay`).'),
        { title: 'Logo', path: ['row', 'col'], text: 'Il logo del riconoscimento.' },
        { title: 'Testo', find: 'body', text: 'Il titolo della card.' },
        { title: 'Freccia', find: 'CTA', text: 'Il tondo `.btn-cta`.' },
      ] },
  } },

  carousel: { section: '18442:86873', componenti: {
    '.atom-cardset-bg': { desc: 'La traccia dipinta dietro le card dei caroselli (il `::after` della `.swiper`).', parts: [root('`color` sceglie grigio, bianco o foto. È più corta delle card: sta dentro, non attorno.')] },
    'mod-swiper-slide-grid': { desc: 'La slide a griglia del carosello 06: tre card impilate.', parts: [root('`breakpoint` cambia la griglia; le card sono istanze vere.'), { title: 'Card', child: 0, text: '`comp-card-simple-text`.' }] },
  } },

  accordion: { section: '18442:86874', componenti: {
    '.atom-accordion-element': {
      desc: 'La voce di accordion del kit (`.accordion-item`).',
      variant: { status: 'open' },
      parts: [
        root('`status` apre e chiude la voce.'),
        { title: 'Intestazione', path: ['row'], text: 'Il `.accordion-button`: testo e segno più o meno.' },
        { title: 'Contenuto', find: 'content', text: 'Slot `content`: si vede solo da aperta.' },
      ] },
  } },

  timeline: { section: '17941:48198', componenti: {
    '.atom-v-steps': {
      desc: 'Il passo della timeline del kit: una card a destra o a sinistra dell\'asse.',
      parts: [
        root('`h-position` alterna i lati; `breakpoint` porta l\'asse a sinistra sotto md.'),
        { title: 'Card', path: ['half-card'], text: 'Data (`has-date`, `date`), titolo (`title`) e bottone (`has-CTA`).' },
        { title: 'Asse', find: '.atom-v-steps-indicator', text: 'Linea e pallino: un atomo a sé.' },
      ] },
    '.atom-v-steps-indicator': { desc: 'Linea e pallino della timeline.', parts: [root('La linea verticale.'), { title: 'Pallino', find: 'dot', text: 'Il pallino del kit è un bordo su un contenuto vuoto.' }] },
    '.atom-v-steps-squircle': { desc: 'La forma arrotondata della timeline.', parts: [root('Forma di servizio.')] },
  } },

  visual: { section: '17941:48197', componenti: {
    '.atom-visual-multiple-element': {
      desc: 'Il pannello del `.visual` a più oggetti: foto con velo, testo e bottone.',
      parts: [
        root('`overlay` sceglie il velo scuro o chiaro, per oggetto come nel kit; il bottone resta in tema scuro anche sul velo chiaro.'),
        { title: 'Testo', path: ['content', 'Text'], text: 'Titolo e testo (`show-text`).' },
        { title: 'Bottone', path: ['content', 'wrap'], text: 'Si accende con `show-CTA`.' },
      ] },
  } },

  intro: { section: '18442:86876', componenti: {
    '.atom-intro-boxed-element': {
      desc: 'L\'intro boxed del kit (`.concept-boxed`): titolo e foto affiancati, oppure solo i titoli su fondo grigio (`.module-intro` senza `.concept-boxed`).',
      variant: { breakpoint: 'md' }, width: 834,
      parts: [
        root('`has-img` e `bg-color` vanno insieme: con la foto il fondo è quello di default, senza è l\'intro di soli titoli su fondo grigio. `breakpoint` cambia l\'impaginazione.'),
        { title: 'Titoli', find: '.atom-main-headings', text: '`.atom-main-headings`.' },
        { title: 'Foto', find: 'img', text: 'La foto dell\'intro.' },
      ] },
    '.atom-intro-photo-element': {
      desc: 'L\'intro fotografica (`.concept-photo`): la foto va a fondo da md, con il velo sotto il testo.',
      variant: { breakpoint: 'md' }, width: 834,
      props: { 'has-card-overlay': true },
      parts: [
        root('Fino a sm impila testo e foto; da md la foto va a fondo e `overlay` sceglie il velo.'),
        { title: 'Titoli', find: '.atom-main-headings', text: '`.atom-main-headings`.' },
        { title: 'Card', find: '.atom-card-overlay', text: '`has-card-overlay` mette la card sulla foto.' },
      ] },
  } },

  // ───────────────────────────────────────────── Input
  fields: { section: '17941:16841', componenti: {
    'comp-input-field': {
      desc: 'Il campo di testo del kit (`.form-control`) con etichetta, prefisso o suffisso e testo di supporto.',
      variant: { 'prefix/suffix': 'prefix' },
      parts: [
        root('`status` cambia bordo, colori ed etichetta; `content` mostra il segnaposto o il valore.'),
        { title: 'Etichetta', path: ['label'], text: '`.form-label`, sopra il campo. Negli stati prende l\'icona di stato.' },
        { title: 'Campo', path: ['field'], text: 'Solo il bordo inferiore. Fuoco e disabilitato cambiano lo spessore; errore e conferma solo il colore. Il valore sta su una riga: il campo taglia, non va a capo.' },
        { title: 'Testo di supporto', path: ['supporting-text'], text: '`.form-text` (`has-supporting-text`); negli stati diventa il messaggio.' },
      ] },
    'comp-input-search': {
      desc: 'Il campo di ricerca: nella pagina del kit è una pillola chiusa col bottone tondo dentro.',
      parts: [root('A fuoco il bordo non cambia: resta solo l\'anello del focus.'), { title: 'Campo', path: ['field'], text: 'Testo e bottone `.btn-cta` dentro il bordo.' }] },
    'comp-select': {
      desc: 'La select del kit (`.form-select`).',
      parts: [
        root('Stessi stati del campo di testo.'),
        { title: 'Etichetta', path: ['label'], text: '`.form-label`.' },
        { title: 'Campo', path: ['field'], text: 'Valore e freccia; la freccia cambia colore con lo stato e resta visibile da disabilitata.' },
        { title: 'Testo di supporto', path: ['supporting-text'], text: '`.form-text`.' },
      ] },
    'comp-text-area': {
      desc: 'La textarea del kit: bordo intero e angoli arrotondati, a differenza del campo.',
      parts: [
        root('Stessi stati e colori del campo di testo.'),
        { title: 'Etichetta', path: ['label'], text: '`.form-label`.' },
        { title: 'Area', path: ['wrap'], text: '`textarea.form-control`.' },
        { title: 'Testo di supporto', path: ['supporting-text'], text: '`.form-text`.' },
      ] },
  } },

  selection: { section: '17941:16842', componenti: {
    'comp-selection': {
      desc: 'Il gruppo di radio o checkbox del kit (`fieldset` con `legend`).',
      parts: [
        root('`type` sceglie radio o checkbox, `orientation` impila le voci o le mette in riga (`form-check-inline`).'),
        { title: 'Legenda', path: ['Legend'], text: 'La `legend`, in `label`.' },
        { title: 'Voci', path: ['wrap'], text: 'Slot `options`: istanze di `.atom-radio-item` o `.atom-checkbox-item`.' },
      ] },
    '.atom-radio-item': { desc: 'La voce radio: controllo ed etichetta.', parts: [root('`selected` e `status`; da disabilitata controllo ed etichetta sbiadiscono insieme.'), { title: 'Controllo', find: 'wrap', text: '`.form-check-input`: cerchio bianco col pallino colorato quando è scelta.' }] },
    '.atom-checkbox-item': { desc: 'La voce checkbox: controllo ed etichetta.', parts: [root('`selected` e `status`.'), { title: 'Controllo', find: 'wrap', text: '`.form-check-input`: si riempie quando è scelta.' }] },
    '.atom-selection-element': { desc: 'Il solo controllo (radio o checkbox) in tutti gli stati.', parts: [root('`type`, `selected`, `status`. Il blu è quello dei controlli di selezione, non quello dei bottoni.')] },
  } },

  'atoms-input': { section: '17941:16843', componenti: {
    '.atom-input-feedback-icon': { desc: 'L\'icona di stato davanti all\'etichetta del form.', parts: [root('`feedback` sceglie errore, conferma o avviso.')] },
  } },

  // ───────────────────────────────────────────── Navigation
  'header-footer': { section: '17941:48345', componenti: {
    'comp-header-barra-federata': {
      desc: 'La barra federata del gruppo, come su posteitaliane.it (decisione del 24/09: sull\'header vince la produzione).',
      width: 1024,
      parts: [
        root('Sta sopra `comp-header-main` in `mod-header`.'),
        { title: 'I nostri siti', find: 'sites-menu', text: 'Apre il menu dei siti (`has-sites-menu`).' },
        { title: 'TG Poste', find: 'tgposte', text: '`has-tgposte`.' },
        { title: 'Azioni', find: 'actions', text: 'Il titolo in borsa (PST) e la lingua.' },
      ] },
    'comp-header-main': {
      desc: 'L\'header del kit: menu, logo e ricerca.',
      width: 1024,
      parts: [
        root('`state=scroll` è la forma compatta dopo lo scorrimento. Da md l\'header è più alto.'),
        { title: 'Menu', find: 'hamburger', text: 'Apre il drilldown.' },
        { title: 'Logo', find: 'Poste Italiane', text: 'Il logo di Poste Italiane.' },
        { title: 'Ricerca', find: 'search', text: 'Apre la ricerca.' },
      ] },
    'comp-footer-main': {
      desc: 'Il footer informativo: righe di link e contatti.',
      variant: { breakpoint: 'lg' }, width: 1024,
      parts: [root('`breakpoint` segue la banda con una variabile: le colonne cambiano frazione da xl (4/4/4 → 3/5/4).'), { title: 'Righe', find: 'container', text: 'Le colonne del `.row` si impilano sotto md.' }] },
    'comp-footer-bottom': {
      desc: 'Il piede del footer: copyright, link legali e badge dei riconoscimenti.',
      variant: { breakpoint: 'lg' }, width: 1024,
      parts: [
        root('`breakpoint` segue la banda: sotto md tutto centrato, da md a sinistra, da lg testi e badge affiancati, da xxl copyright e link in riga.'),
        { title: 'Testi', find: 'left', text: 'Copyright e link legali (slot `link`), che vanno a capo dentro la colonna.' },
        { title: 'Badge', find: 'logos', text: 'Slot `logos`; senza partner (`has-partner-badges`) il kit usa la forma «slim».' },
      ] },
  } },

  menu: { section: '17941:48346', componenti: {
    '.atom-top-menu-item': { desc: 'La voce della barra federata.', parts: [root('`active` e `state`; `has-dropdown` accende la freccia.'), { title: 'Voce', find: 'wrap', text: 'Testo in `label`.' }] },
    '.atom-main-menu-item': { desc: 'Il comando dell\'header (Menu, Cerca).', parts: [root('`state` per l\'hover.'), { title: 'Icona', find: 'menu-icon', text: 'Icona del comando.' }, { title: 'Etichetta', find: 'label', text: 'In `label`; da md compare accanto all\'icona.' }] },
    '.atom-top-menu-action': { desc: 'L\'azione a destra della barra federata (lingua).', parts: [root('`state` per l\'hover.'), { title: 'Voce', find: 'item-wrap', text: 'Icona e testo in `label`.' }] },
    'mod-drilldown-menu': {
      desc: 'Il menu a livelli del sito: tre colonne da lg, un pannello alla volta sotto.',
      parts: [
        root('`layout` sceglie colonne o pannello singolo; il menu è un overlay fisso sotto l\'header.'),
        { title: 'Livello 1', find: '#layer-01', text: 'Slot `layer-1`.' },
        { title: 'Livello 2', find: '#layer-02', text: 'Slot `layer-2` (`has-layer-2`).' },
        { title: 'Livello 3', find: '#layer-03', text: 'Slot `layer-3` (`has-layer-3`).' },
      ] },
    'mod-side-offcanvas': { desc: 'Il pannello laterale del kit (`.offcanvas`).', parts: [root('Si chiude con la croce.'), { title: 'Contenuto', find: 'panel', text: 'Slot `panel`.' }, { title: 'Chiudi', find: '.btn-close', text: 'La `.btn-close`.' }] },
  } },

  sidebar: { section: '17941:48347', componenti: {
    '.atom-nav-v-element': { desc: 'La navigazione verticale di una foglia: intestazione e voci.', variant: { state: 'open' }, parts: [root('`state` chiusa, aperta o sempre aperta (da lg).'), { title: 'Intestazione', child: 0, text: '`.atom-nav-v-heading`.' }, { title: 'Voci', child: 1, text: 'Slot `ul` di `.atom-nav-v-li`.' }] },
    '.atom-nav-v-heading': { desc: 'L\'intestazione della navigazione verticale.', parts: [root('`state`: il toggle sotto lg, il titolo da lg.'), { title: 'Testo', find: 'item-wrap', text: 'In `label`.' }] },
    '.atom-nav-v-li': { desc: 'La voce della navigazione verticale.', parts: [root('`level` rientra la voce, `state` la accende, `has-son` mette la freccia.'), { title: 'Testo', find: 'item-wrap', text: 'In `label`.' }, { title: 'Freccia', find: 'icon-wrap', text: 'Solo se la voce ha figli.' }] },
    '.atom-nav-menu-heading': { desc: 'Il titolo di un gruppo di voci nel menu.', parts: [root('`state`: normale, hover o link.'), { title: 'Testo', find: 'item-wrap', text: 'Testo e freccia.' }] },
    '.atom-contextual-share': { desc: 'La condivisione della colonna contestuale.', parts: [root('Una riga di bottoni-icona col filo sotto; `has-caption` aggiunge il tempo di lettura.'), { title: 'Didascalia', find: 'caption-wrap', text: 'Tempo di lettura.' }, { title: 'Bottoni', find: 'row', text: 'Slot `links`.' }] },
    '.atom-contextual-menu-item': { desc: 'La voce del menu contestuale.', parts: [root('`state` accende la voce corrente.'), { title: 'Testo', find: 'item-wrap', text: 'Il testo della voce.' }] },
    '.atom-contextual-object': { desc: 'Il blocco di contatti della colonna contestuale.', parts: [root('Blocchi di testo impilati.'), { title: 'Blocco', child: 1, text: 'Nome, telefono, mail.' }] },
  } },

  tabs: { section: '17941:48348', componenti: {
    '.atom-nav-tabs': { desc: 'La barra a tab del kit (`.nav-tabs`).', parts: [root('`breakpoint`: la barra cambia dimensione del testo con la banda, come il titolo dell\'intro.'), { title: 'Tab', child: 0, text: '`.atom-intestazione-tab-item`.' }] },
    '.atom-intestazione-tab-item': { desc: 'La singola tab.', variant: { state: 'active' }, parts: [root('`state` e `breakpoint`; la barra della tab attiva sta dentro la tab, non aggiunge altezza.'), { title: 'Etichetta', find: 'label', text: 'Il testo della tab.' }, { title: 'Indicatore', find: 'active-indicator', text: 'La barra della tab attiva.' }] },
    '.atom-list-toggle': { desc: 'La barra a pillole (`.nav-tabs.list-toggle`).', parts: [root('Le pillole sono in linea e centrate col testo, non col flex: lo stacco è il glifo spazio.'), { title: 'Pillola', child: 0, text: '`.atom-button`.' }] },
    '.atom-breadcrumbs': { desc: 'La briciola del kit.', parts: [root('Fino a quattro livelli (`has-level-II`, `-III`, `-IV`).'), { title: 'Radice', find: 'root', text: 'Freccia e primo livello, in `Root`.' }, { title: 'Livello', find: 'II', text: '`.atom-pill type=crumb`, intero o accorciato (`crumb-trim`).' }] },
  } },

  pager: { section: '17941:48349', componenti: {
    'comp-navigazione-pager': { desc: 'La paginazione del kit (`ul.pagination`).', parts: [root('`has-arrows` accende le frecce.'), { title: 'Pagine', find: 'row', text: 'Slot di `.atom-page-item`.' }] },
    'comp-navigazione-rail': { desc: 'La barra di filtri che scorre in orizzontale.', parts: [root('`form` sceglie filtri o swiper, `overflow` mostra le frecce quando la barra scorre.'), { title: 'Filtri', find: 'row', text: 'Slot `row` di bottoni.' }] },
    '.atom-page-item': { desc: 'Il tondo col numero della paginazione (`.page-item`).', parts: [root('`active` accende la pagina corrente.'), { title: 'Numero', find: 'label', text: 'In `label`.' }] },
  } },

  'carousel-controls': { section: '17941:48350', componenti: {
    '.atom-card-carousel-controls': { desc: 'I controlli sotto un carosello: CTA, puntini, frecce e autoplay.', variant: { breakpoint: 'md', 'has-carousel-controls': 'true' }, parts: [root('Sotto md sono due righe, da md una; con poche slide Swiper li nasconde.'), { title: 'Controlli', find: 'row', text: 'CTA a sinistra, puntini e frecce a destra.' }] },
    '.atom-dots': { desc: 'I puntini della paginazione di Swiper.', parts: [root('`active` e `of`: pallino corrente e totale.')] },
    '.atom-dot': { desc: 'Il singolo puntino.', parts: [root('`status`: normale, attivo o «ce ne sono altri».')] },
    '.atom-rail-controls': { desc: 'Le frecce della barra che scorre.', parts: [root('`direction` e `active`; `overflow` le mostra solo se la barra scorre.')] },
    '.atom-autoplay-control': { desc: 'Il bottone play/pausa del carosello.', parts: [root('`action` sceglie l\'icona.'), { title: 'Bottone', child: 0, text: 'Tondo `.btn-cta`.' }] },
    '.atom-thumbnail': { desc: 'La miniatura della gallery.', parts: [root('`state`: la miniatura attiva ha il bordo blu del kit.'), { title: 'Foto', child: 0, text: 'Segnaposto 16:9.' }] },
  } },

  // ───────────────────────────────────────────── Overlays
  modal: { section: '18460:108', componenti: {
    'mod-modal': {
      desc: 'La modale del kit (`.modal`): intestazione, corpo e piè.',
      parts: [
        root('`type` sceglie contenuto o immagine; `has-footer` accende il piè.'),
        { title: 'Intestazione', find: '.modal-header', text: '`comp-intestazione-fascia` dentro la `.modal-header`.' },
        { title: 'Corpo', find: 'body', text: 'Slot `body`.' },
        { title: 'Piè', find: '.modal-footer', text: 'Bottoni.' },
        { title: 'Chiudi', find: '.btn-close', text: 'La `.btn-close` in alto a destra.' },
      ] },
  } },

  // ───────────────────────────────────────────── Content sections
  'sez-header': { section: '4292:39838', componenti: {
    'mod-header': { desc: 'L\'header di pagina: barra federata e header.', width: 1024, parts: [root('`state=Scroll` è la forma dopo lo scorrimento.'), { title: 'Barra federata', child: 0, text: '`comp-header-barra-federata`.' }, { title: 'Header', child: 1, text: '`comp-header-main`.' }] },
  } },
  'sez-intro': { section: '4347:180709', componenti: {
    'mod-intro-boxed': { desc: 'La fascia dell\'intro boxed.', parts: [root('`mode=minimal` è l\'intro senza foto, di soli titoli su fondo grigio (`.module-intro` senza `.concept-boxed`).'), { title: 'Intro', child: 0, text: '`.atom-intro-boxed-element`.' }] },
    'mod-intro-background': { desc: 'La fascia dell\'intro fotografica.', parts: [root('Foto a fondo col velo.'), { title: 'Intro', child: 0, text: '`.atom-intro-photo-element`.' }] },
  } },
  'sez-nav': { section: '4292:29518', componenti: {
    'mod-nav-v': { desc: 'La navigazione verticale di una foglia.', parts: [root('Contiene `.atom-nav-v-element`.')] },
    'mod-widget-utility': { desc: 'Il riquadro di utilità (testo e due bottoni).', parts: [root('Testo a sinistra, bottoni a destra.'), { title: 'Testo', child: 0, text: 'Didascalia (`has-caption`) e testo (`has-p`).' }] },
  } },
  'sez-extra': { section: '4297:55297', componenti: {
    'mod-widget-foto': { desc: 'La foto col nome del manager.', parts: [root('Foto 4:5, poi nome in `.caption` e ruolo, sotto la foto come nel rail di `menu`.')] },
    'mod-contextual': { desc: 'La colonna contestuale di una foglia: condivisione, contatti e menu.', parts: [root('`breakpoint`: da lg in colonna a destra.'), { title: 'Condivisione', child: 0, text: '`has-share`.' }, { title: 'Contatti', child: 1, text: '`has-text`.' }, { title: 'Menu', child: 2, text: '`has-menu`.' }] },
  } },
  'sez-footer': { section: '4292:50268', componenti: {
    'mod-footer': { desc: 'Il footer di pagina.', parts: [root('`has-info` accende il footer informativo.'), { title: 'Informativo', child: 0, text: '`comp-footer-main`.' }, { title: 'Piede', child: 1, text: '`comp-footer-bottom`.' }] },
  } },
  'sez-principale': { section: '4297:55296', componenti: {
    'mod-cardset-carousel': { desc: 'La fascia carosello del kit: intestazione, traccia, card e controlli.', parts: [root('`slides` è il numero di card visibili, `pi-position` la posizione della traccia.'), { title: 'Intestazione', find: 'comp-intestazione-fascia', text: 'Titolo di fascia.' }, { title: 'Traccia', find: 'bg-wrap', text: 'La traccia dipinta: più corta delle card.' }, { title: 'Card', find: 'cards', text: 'Slot `cards`: tante card quante la fascia ne mostra.' }, { title: 'Controlli', find: '.atom-card-carousel-controls', text: 'CTA, puntini e frecce.' }] },
    'mod-cardset-rows': { desc: 'La griglia di card a righe.', width: 1024, parts: [root('`has-headings` e `has-bottom-row`.'), { title: 'Card', find: 'row', text: 'Slot `rows`.' }] },
    'mod-cardset-columns': { desc: 'Le card in colonne con titolo.', width: 1024, parts: [root('Fino a quattro colonne, ognuna con uno slot.')] },
    'mod-lancio': { desc: 'Il lancio: testo a sinistra, card o immagine a destra.', parts: [root('`right-content` sceglie card o immagine.'), { title: 'Testo', find: 'col', text: 'Intestazione, testo e bottone.' }, { title: 'Card', find: 'cards', text: 'Slot `cards`.' }] },
    'mod-accordion': { desc: 'La fascia di accordion.', parts: [root('Uno slot di voci.'), { title: 'Voci', find: 'row', text: 'Slot `section`.' }] },
    'mod-tabella': { desc: 'La fascia con tabella.', parts: [root('`col` sceglie il numero di colonne.'), { title: 'Intestazione', child: 0, text: '`show-section-heading`.' }, { title: 'Tabella', child: 1, text: 'Slot `rows`.' }] },
    'mod-masonry-gallery': { desc: 'La gallery a mattoni.', parts: [root('Tre colonne di foto.')] },
    'mod-v-steps': { desc: 'La fascia timeline.', parts: [root('Intestazione, passi, bottone (`has-CTA`).'), { title: 'Passi', find: 'row', text: 'Slot `steps`.' }] },
    'mod-infografica': { desc: 'La fascia della card PST.', parts: [root('Intestazione, card, bottone.'), { title: 'Card', child: 1, text: '`.atom-PST-card`.' }] },
    'mod-gallery': { desc: 'La gallery con anteprima e miniature.', parts: [root('`has-thumbs` e `has-CTA`.'), { title: 'Anteprima', find: '.swiper.swiper-preview', text: 'La foto grande.' }, { title: 'Miniature', find: '.swiper.swiper-thumbs', text: '`.atom-thumbnail`.' }] },
    'mod-visual-accent': { desc: 'La fascia foto con il pannello giallo e il riquadro.', variant: { breakpoint: 'md' }, parts: [root('Una variante per banda.')] },
    'mod-visual-minimal': { desc: 'Il `.visual.mode-minimal`: uno, due o tre pannelli.', parts: [root('`type` e `text-cols`.')] },
  } },
};
