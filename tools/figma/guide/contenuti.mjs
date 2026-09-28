// Contenuti delle guide di famiglia (28/09). Regola dell'utente: solo cose utili a chi compone, niente valori che
// l'inspect già dà (altezze, raggi, padding, esadecimali, nomi di stile). Ogni indicazione dice da dove viene:
// «Dal kit HTML» (il sito fa così), «Raccomandazione» (scelta di progetto), «Decisione del gg/mm» (registrata in CODA).
// Le pagine citate sono le dieci del pacchetto (html kit/dist/pages), contate sul DOM risolto il 28/09.

const DA_FARE = '«Dal kit HTML»: il sito fa così. «Raccomandazione»: è una scelta di progetto. «Decisione»: l\'ha presa il team, con la data.';
const USO = 'Cosa cambia con la banda e dove il kit HTML usa questi componenti.';
const DISPLAY = '17941:16838', NAV = '13194:219962', OVER = '18459:201', ACTION = '17941:16836', INPUT = '17941:16839';

export const PAGINE = { display: DISPLAY, navigation: NAV, overlays: OVER, action: ACTION, input: INPUT };

export const GUIDE = [
  // ---------------------------------------------------------------- Display
  {
    key: 'headings', page: DISPLAY, section: '18442:86875', name: 'guide · headings', title: 'Headings',
    lead: 'I titoli di fascia e di pagina. `comp-intestazione-fascia` è la `.content-heading` del kit: didascalia facoltativa, titolo con la barretta gialla della `.separator`, testo introduttivo e un rimando. `.atom-main-headings` è il blocco titolo delle intro, con sottotitolo e bottoni.',
    classi: '.content-heading · .separator · .caption · .lead · .heading · .module-heading',
    moduli: 'mod-cardset-carousel, mod-cardset-rows, mod-tabella (intestazione di fascia); mod-intro-boxed, mod-intro-background (blocco titolo)',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Cosa cambia con la banda', 'Il titolo dell\'intro è, con la barra a tab, l\'unico testo del kit che cambia dimensione con la banda: lo porta lo stile di testo, non una variante. Il titolo di fascia è uguale a ogni larghezza. Il confronto per banda è nella tavola «Tipografia per breakpoint» accanto a intro e tab.'],
          ['Livello del titolo', 'Il titolo di fascia è un h2; in una foglia può scendere a h3 (`title-level`), come nelle sotto-sezioni di Customer Experience. L\'unico h1 della pagina è quello dell\'intro.'],
        ] },
        { type: 'table', rows: [
          ['Titolo di fascia con separatore', 'tutte le dieci pagine (31 volte)', 'apre ogni section di contenuto, anche quelle dei caroselli'],
          ['Titolo di sotto-sezione (h3)', 'Foglia Customer Experience', 'una sezione dentro un\'altra'],
          ['Blocco titolo dell\'intro', 'le nove pagine con un modulo intro', 'il titolo della pagina, con sottotitolo e bottoni'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — La didascalia sopra il titolo dice la categoria del contenuto ed è facoltativa (vetrina Content, «Intestazione principale»).',
          'Raccomandazione — Non usare il titolo di fascia come titolo di una card o di un box: la barretta della `.separator` segna l\'inizio di una section.',
        ]] },
        { type: 'buone', items: [
          'Didascalia, testo introduttivo e separatore si spengono con le booleane (`has-caption`, `has-sub`, `has-separator`), non togliendo livelli.',
          'I titoli di fascia del kit hanno peso medio: su un titolo lungo il bold rende una riga in più.',
          'Il testo si scrive nelle proprietà (`section-title`, `section-caption`), non nel livello: una copia fatta dal livello porta con sé il titolo vecchio.',
        ] },
      ] },
    ],
  },
  {
    key: 'text', page: DISPLAY, section: '17941:48199', name: 'guide · text', title: 'Text',
    lead: 'La prosa delle pagine: il blocco `.content` con paragrafi, `.lead`, elenchi e citazioni. `atom-text-block-element` è il blocco di prosa nelle sue forme (`p-type`), `.atom-ul` l\'elenco puntato, `comp-blockquote` la citazione con l\'autore.',
    classi: '.content · .lead · .fs-base · ul · ul.list-file · figure > blockquote.blockquote · .blockquote-footer > cite',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Cosa porta il blocco', 'Il `.content` tiene insieme titoli, `.lead`, paragrafi ed elenchi con i suoi stacchi: non si aggiungono margini a mano fra un paragrafo e l\'altro. Note, fonti e testo complementare vanno in `.fs-base` (vetrina Content).'],
          ['Breakpoint', 'La prosa non cambia con la banda: cambia la larghezza della colonna, e con lei il numero di righe. Prima di misurare una fascia si porta dentro il testo vero: un segnaposto corto non va a capo.'],
        ] },
        { type: 'table', rows: [
          ['Prosa con .lead ed elenchi', 'le foglie: Customer Experience, Educazione finanziaria, Comunicato, Manager', 'il corpo della pagina'],
          ['Elenco puntato', 'nove pagine su dieci (19 elenchi)', 'i punti chiave dentro un testo'],
          ['Citazione', 'Foglia Comunicato, Foglia Manager, Menu, Sub-home Sostenibilità', 'una dichiarazione con il suo autore'],
          ['Elenco di file', 'Foglia Customer Experience', 'documenti da scaricare, con il tipo di file'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Un a capo del kit (`<br />`) resta nello stesso capoverso: in Figma è Maiusc+Invio. Invio apre un capoverso nuovo e aggiunge lo stacco.',
          'Dal kit HTML — Non dare interlettera alla prosa: nel kit la prosa e il testo delle card non ne hanno. L\'interlettera sta solo sulle classi `.fs-*`.',
        ]] },
        { type: 'buone', items: [
          'Un elenco con lo stacco fra le voci si compone con `.atom-ul`, una voce per riga: dentro un elenco puntato Figma ignora lo stacco fra i capoversi.',
          'Il grassetto nella prosa è semi bold, come lo `<strong>` del kit.',
          'Gli spazi non separabili del testo di partenza si tengono: decidono dove va a capo una riga.',
        ] },
      ] },
    ],
  },
  {
    key: 'labels', page: DISPLAY, section: '17944:3590', name: 'guide · labels', title: 'Labels',
    lead: 'Le etichette piccole del kit. `.atom-pill` porta il `.tag` in più forme: con il pallino (`tag-dot`), piena, e come livello della briciola. `.atom-badge` è il bollino tondo con illustrazione dei box-rack, `.atom-stock-pill` l\'andamento del titolo nella barra federata.',
    classi: '.tag · .tag.tag-dot · li.breadcrumb-item · .box-rack (bollino) · badge PST della barra federata',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Quale forma', 'Nelle dieci pagine del kit i tag sono tutti con il pallino, sulla riga della data delle card di comunicati e news; il tag pieno compare solo nella vetrina delle card. Il bollino sta nei box-rack delle fasce foto (premi, sponsorizzazioni). Nessuna delle tre cambia con la banda.'],
          ['Badge del titolo', 'Verde quando il titolo sale, grigio quando scende. Il grigio è quello del kit e non quello di posteitaliane.it (decisione del 24/09): la differenza del sito è registrata, non riprodotta.'],
        ] },
        { type: 'table', rows: [
          ['Tag con il pallino', 'Comunicati, Foglia Comunicato, Homepage, Sub-home Investitori, Educazione finanziaria', 'la categoria di una card'],
          ['Bollino', 'Comunicati, Customer Experience, Educazione finanziaria, Homepage', 'premi e riconoscimenti dentro una fascia foto'],
          ['Badge del titolo', 'tutte le pagine, nella barra federata', 'la quotazione del titolo'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Il tag con il pallino segue la data sulla stessa riga della card.',
          'Raccomandazione — Non mescolare tag pieni e tag con il pallino nella stessa fila di card: nelle pagine del kit c\'è solo il secondo.',
        ]] },
        { type: 'buone', items: [
          'Il testo della pillola è la proprietà `label`: non si staccano le istanze per cambiarlo.',
          'Il livello accorciato della briciola (`crumb-trim`) si sceglie livello per livello: v. la guida di tabs and breadcrumbs.',
        ] },
      ] },
    ],
  },
  {
    key: 'tables', page: DISPLAY, section: '17941:48195', name: 'guide · tables', title: 'Tables',
    lead: 'Le tabelle del kit sono tabelle HTML di Bootstrap dentro una `figure.figure-table`, che tiene insieme titolo, descrizione, tabella e note. `comp-figure-table` è la figure, `.atom-table-row` la riga, `.atom-table-cell` la cella; `mod-tabella` (Content sections) è la tabella dentro una fascia.',
    classi: '.figure-table · figcaption · .figure-description · .table-responsive · .table-bordered · .table-striped · .table-hover · .tbody-light · .figure-extra(-bordered)',
    moduli: 'mod-tabella',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Scorrimento', 'Sotto md una tabella larga scorre in orizzontale (`.table-responsive`) e il kit lo segnala con una linea arancione sul lato dove c\'è ancora contenuto: a riposo solo a destra. In Figma è `is-scrolling`, da accendere dove il kit scorre davvero: lo dice il DOM del kit, non la larghezza del frame.'],
          ['Colonne', 'Le colonne di larghezza diversa si fanno sulle celle, dentro lo slot della riga, nel telaio: non serve una main per ogni tabella.'],
        ] },
        { type: 'table', rows: [
          ['Tabella con titolo e note', 'Foglia Customer Experience, Foglia Comunicato', 'dati complessi con fonte e note'],
          ['Intestazioni di riga leggere (`tbody-light`)', 'Foglia Customer Experience', 'lettura per righe'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Titolo e descrizione stanno nella `figure` (`figcaption`, `.figure-description`): restano legati alla tabella anche per chi usa uno screen reader.',
          'Raccomandazione — Non comporre una tabella con testi sciolti o con un testo per colonna: righe e celle condividono i bordi, e fuori dai componenti la griglia si sfalsa.',
        ]] },
        { type: 'buone', items: [
          'L\'intestazione di riga ha due forme: grigia in un corpo normale (`th-row`), bianca con `tbody-light` (`th-row-light`).',
          'Un\'icona in una cella (spunta, croce) si sceglie con lo scambio `icon`, riga per riga.',
          'Le note a piè di tabella sono uno slot: se ne mettono quante ne ha il contenuto.',
        ] },
      ] },
    ],
  },
  {
    key: 'data', page: DISPLAY, section: '17941:48196', name: 'guide · data and charts', title: 'Data and charts',
    lead: 'I dati del titolo. `.atom-PST-card` e `.atom-PST-graph` non hanno un\'ancora nel kit v1.2.2: il kit ha solo il badge del titolo nella barra federata e, in Sub-home Investitori, un segnaposto per il grafico (un\'immagine a opacità ridotta).',
    classi: 'nessuna classe dedicata · immagine bg-placeholder-chart.png in .content.content-pills (Sub-home Investitori)',
    moduli: 'mod-infografica',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Stato', 'Sono componenti di progetto, non del kit: prima di usarli in una pagina nuova va chiarito con chi sviluppa se il sito li prevede. `.atom-PST-card` ha una forma per mobile e una da md (`breakpoint`).'],
          ['Il segnaposto del kit', 'Scala con la colonna: è un\'immagine fluida, alta in proporzione alla larghezza, fra due righe vuote.'],
        ] },
        { type: 'table', rows: [
          ['Segnaposto del grafico', 'Sub-home Investitori', 'l\'area riservata al grafico del titolo'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Raccomandazione — In un telaio che riproduce il kit, dove il kit ha il segnaposto va il segnaposto.',
          'Raccomandazione — Non presentare questi componenti come del kit: una resa che il kit non ha si segnala, non si disegna come definitiva.',
        ]] },
      ] },
    ],
  },
  {
    key: 'carousel', page: DISPLAY, section: '18442:86873', name: 'guide · carousel', title: 'Carousel',
    lead: 'I caroselli del kit sono Swiper: una fascia con intestazione, una fila di card e la riga dei controlli. Il modulo è `mod-cardset-carousel` (Content sections); qui stanno `.atom-cardset-bg`, il binario dipinto sotto le card, e `mod-swiper-slide-grid`, la griglia di slide su più righe.',
    classi: '.swiper · .card-set · .bg-track · .bg-track-over · data-pi-position (default · track · track-over) · .swiper-action',
    moduli: 'mod-cardset-carousel',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Quante slide', 'Il kit ha tre profili di slide visibili — 1·2·3·4, 1·2·3·3 e 1·2·2·2 — che cambiano a md, lg e xxl: sotto md si vede sempre una slide sola. Nello slot vanno le card che il kit mostra a quella banda, non tutte.'],
          ['Binario e controlli', 'Il binario grigio (`.bg-track`) sta dietro le card ed è più corto di loro; `data-pi-position` decide come la fila si appoggia al binario (`pi-position`). Sotto md i controlli vanno su due righe, da md su una.'],
        ] },
        { type: 'table', rows: [
          ['Fila sul binario (`track`)', 'Homepage, Sub-home Investitori e Sostenibilità, Customer Experience, Educazione finanziaria', 'la forma più comune'],
          ['Senza binario sotto (`default`)', 'Homepage, un solo carosello (03b)', 'card senza fondo dietro'],
          ['Binario sopra (`track-over`)', 'Homepage, Sub-home Investitori (caroselli 04)', 'card grandi a due per volta'],
          ['Griglia di slide', 'il carosello 06 del kit', 'più righe di card nella stessa slide'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Decisione del 24/09 — Le card di una fila si pareggiano in altezza e non lasciano buchi a destra, in tutti i telai: il kit da solo non lo fa, posteitaliane.it sì.',
          'Dal kit HTML — In un carosello non si mescolano pannelli chiari e scuri: tutto il carosello tiene la stessa configurazione (vetrina Module).',
        ]] },
        { type: 'buone', items: [
          'Le card stanno in cima alla fila: la slide non stira la card.',
          'Il profilo di slide si legge dagli attributi `data-slides-per-view-*` della fascia di partenza, non dalla fascia da cui si clona.',
          'Con meno card delle slide visibili Swiper toglie frecce e puntini: v. la guida carousel controls.',
        ] },
      ] },
    ],
  },
  {
    key: 'accordion', page: DISPLAY, section: '18442:86874', name: 'guide · accordion', title: 'Accordion',
    lead: 'L\'accordion del kit è quello di Bootstrap, con spaziature, fondo e focus del kit. `.atom-accordion-element` è una voce, aperta o chiusa; `mod-accordion` (Content sections) è il contenitore con le voci nello slot.',
    classi: '.accordion · .accordion-item · .accordion-button · .accordion-collapse · .accordion-body > .content',
    moduli: 'mod-accordion',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Uso', 'Per FAQ, elenchi informativi e contenuti lunghi da aprire a richiesta (vetrina Accordion). Il corpo di una voce è un blocco `.content`: ci va la prosa con i suoi stili.'],
          ['Breakpoint', 'L\'accordion non cambia con la banda. Non va confuso con i filtri o i menu che il layout raccoglie a certe larghezze: quelli si disegnano anche aperti, accanto al telaio chiuso (decisione del 26/09).'],
        ] },
        { type: 'table', rows: [
          ['Voci da aprire', 'nessuna delle dieci pagine: solo la vetrina, che indica Educazione finanziaria', 'contenuti da aprire a richiesta'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Ogni voce ha un\'etichetta che dice cosa apre; lo stato aperto o chiuso lo dichiara il bottone (`aria-expanded`).',
          'Raccomandazione — Non chiudere in un accordion il contenuto che serve a tutti per capire la pagina.',
        ]] },
        { type: 'buone', items: [ 'Aperta o chiusa è la variante `status`; il contenuto della voce è uno slot.' ] },
      ] },
    ],
  },
  {
    key: 'timeline', page: DISPLAY, section: '17941:48198', name: 'guide · timeline', title: 'Timeline',
    lead: 'La timeline del kit è un albero verticale di eventi in ordine cronologico, a colonne alternate: ogni tappa è una card evento. `.atom-v-steps` è la tappa, `.atom-v-steps-indicator` il pallino con la linea, `.atom-v-steps-squircle` l\'elemento grafico della tappa; `mod-v-steps` (Content sections) è la timeline intera.',
    classi: '.timeline-tree · li.row · .tl-left · .tl-right · card simple evento',
    moduli: 'mod-v-steps',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Colonne', 'Da md le tappe si alternano ai due lati della linea (`h-position`); sotto md stanno da una parte sola (`breakpoint`). Da xl la timeline è più stretta della riga: dieci colonne su dodici, centrate.'],
          ['Contenuto', 'Il kit supporta nella timeline solo le card simple (vetrina Timeline).'],
        ] },
        { type: 'table', rows: [
          ['Timeline di eventi', 'Sub-home Investitori', 'appuntamenti in ordine cronologico'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Una tappa è una card evento: data, titolo e un\'azione.',
          'Dal kit HTML — Non mettere nella timeline card con foto o card icona: il kit supporta solo le card simple.',
        ]] },
        { type: 'buone', items: [
          'Data e CTA si spengono con `has-date` e `has-CTA`.',
          'Pallino e linea sono decorazioni del CSS: non hanno testo né proprietà.',
        ] },
      ] },
    ],
  },
  {
    key: 'visual', page: DISPLAY, section: '17941:48197', name: 'guide · visual', title: 'Visual',
    lead: 'Il visual è una fascia fotografica fra le sezioni, con testo e bottone sopra un velo scuro o chiaro. `.atom-visual-multiple-element` è un oggetto del visual multiplo; le fasce intere sono `mod-visual-minimal` e `mod-visual-accent` (Content sections).',
    classi: '.section-visual · .visual · .mode-minimal · .mode-multi · .visual-object · .visual-overlay · data-pi-overlay (dark · light) · data-bs-theme',
    moduli: 'mod-visual-minimal, mod-visual-accent',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Velo e tema', 'Il velo è per oggetto: `dark` porta il testo chiaro, `light` il testo scuro. Nel kit l\'unico velo chiaro è il secondo pannello del visual triplo, e il bottone resta nel tema scuro anche lì.'],
          ['Breakpoint', 'Nel visual multiplo gli oggetti si affiancano da md e si impilano sotto; nel triplo stanno tutti e tre su una riga da xl.'],
        ] },
        { type: 'table', rows: [
          ['Visual minimal', 'Foglia Educazione finanziaria, Foglia Manager, Menu', 'un solo messaggio su una foto'],
          ['Visual multiplo', 'Homepage', 'più messaggi in parallelo'],
          ['Fascia gialla (module display)', 'Foglia Customer Experience', 'separare due parti della pagina'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Il velo si sceglie sulla foto: scuro sulle foto chiare, chiaro sulle foto scure (vetrina Module).',
          'Raccomandazione — Non ricolorare a mano il testo sopra il velo: il colore lo porta il tema, che in Figma è il modo di Theme appuntato sull\'oggetto.',
        ]] },
        { type: 'buone', items: [
          'Testo e CTA si spengono con `show-text` e `show-CTA`.',
          'Le foto vengono da «Image assets»: si riusa l\'immagine già nel file, cambiando solo l\'immagine del riempimento, così il velo resta.',
        ] },
      ] },
    ],
  },
  {
    key: 'intro', page: DISPLAY, section: '18442:86876', name: 'guide · intro', title: 'Intro',
    lead: 'La testata della pagina, il `.module-intro` del kit. `.atom-intro-boxed-element` è l\'intro con la foto accanto al testo (`concept-boxed`) o senza foto; `.atom-intro-photo-element` l\'intro con la foto a tutta larghezza (`concept-photo`). Le fasce intere sono `mod-intro-boxed` e `mod-intro-background` (Content sections).',
    classi: '.module-intro · .concept-boxed · .concept-photo · .mode-minimal · .module-overlay · data-pi-overlay · data-pi-theme-switch · .module-heading',
    moduli: 'mod-intro-boxed, mod-intro-background',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Boxed', 'Fino a md la foto scala e va sotto il testo; da lg sta accanto e il bordo può tagliarla. `mode-minimal` toglie la foto da lg. Il fondo è grigio su desktop e bianco su mobile (vetrina Module).'],
          ['Photo', 'Fino a sm il testo sta sopra e la foto sotto, ritagliata al centro; da md la foto è lo sfondo e il testo le sta sopra, con il velo: `gradient` è il predefinito del kit. Sotto md il velo non serve, per questo lì esiste solo `overlay=none`.'],
        ] },
        { type: 'table', rows: [
          ['Intro boxed', 'Customer Experience, Manager, Menu, Sub-home Investitori, Sub-home Sostenibilità', 'testata con la foto accanto'],
          ['Intro photo', 'Comunicati, Educazione finanziaria, Homepage', 'testata con la foto di sfondo'],
          ['Intro senza foto', 'Foglia Comunicato', 'testata di solo testo, su fondo grigio'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — La briciola sta sopra il titolo e il titolo è l\'unico h1 della pagina.',
          'Dal kit HTML — In un carosello di intro non si mescolano pannelli chiari e scuri: tutto il carosello tiene lo stesso velo (vetrina Module).',
        ]] },
        { type: 'buone', items: [
          'La banda si sceglie con `breakpoint` per telaio; il velo con `overlay`, che sotto md vale solo `none`.',
          'Nell\'intro boxed `has-img` e `bg-color` vanno cambiati insieme: senza foto il fondo è `alt`.',
          'Il kit usa tre foto per banda (mobile, tablet, desktop): nei telai si mette quella della banda.',
        ] },
      ] },
    ],
  },
  // ---------------------------------------------------------------- Navigation
  {
    key: 'header-footer', page: NAV, section: '17941:48345', name: 'guide · header and footer', title: 'Header and footer',
    lead: 'Testata e piede di tutte le pagine. `comp-header-barra-federata` è la barra del gruppo in cima, `comp-header-main` la barra con menu, logo e ricerca; `comp-footer-main` il piede informativo, `comp-footer-bottom` la fascia finale con link e loghi dei partner. `mod-header` e `mod-footer` (Content sections) li mettono insieme.',
    classi: '.section-fedbar · .section-navbar · .navbar-object-mainmenu · .section-footer-info · .section-footer-extra',
    moduli: 'mod-header, mod-footer',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Header', 'Sull\'header vince posteitaliane.it (decisione del 24/09): la barra federata è quella del sito, con «I nostri siti» e il logo TG, in ogni telaio. Allo scroll la barra principale passa allo stato `scroll`.'],
          ['Breakpoint', 'L\'header segue la banda da solo. Il footer ha una forma per gruppo di bande (`breakpoint`: xs · md · lg · xxl): sotto md le colonne si impilano.'],
        ] },
        { type: 'table', rows: [
          ['Header e footer', 'tutte le dieci pagine', 'struttura comune'],
          ['Footer senza loghi dei partner («Slim»)', 'nessuna pagina: lo indica il commento del markup', 'quando non ci sono partner'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Senza partner si toglie il blocco dei loghi e si passa al footer «Slim» (`has-partner-badges`).',
          'Decisione del 24/09 — Non riportare nella library la barra federata del kit (Privati · Business · Premium · Chi siamo): vale quella di posteitaliane.it.',
        ]] },
        { type: 'buone', items: [
          'In un telaio header e footer si sostituiscono clonandoli dal telaio del kit della stessa tela, non si correggono a mano.',
          'I testi del footer sono quelli del kit e non sono proprietà.',
        ] },
      ] },
    ],
  },
  {
    key: 'menu', page: NAV, section: '17941:48346', name: 'guide · menu', title: 'Menu',
    lead: 'Il menu principale. `mod-drilldown-menu` è il pannello che si apre dal bottone «Menu» e scende per livelli; `mod-side-offcanvas` il pannello laterale di «I nostri siti»; gli atomi sono le voci della barra federata e il bottone del menu. Il prototipo sta nella page «Menu».',
    classi: '.drilldown · .navbar-object-mainmenu · .offcanvas · .fedbar-nav · .fedbar-object · .card-mini',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Livelli', 'Da lg i livelli del drilldown stanno in colonne (`layout=columns`), sotto lg in una colonna sola (`single`), con il ritorno in alto. Le voci con figli hanno la chevron; le voci-link no, ma il posto della chevron resta, quindi il testo va a capo allo stesso punto.'],
          ['Aperto e chiuso', 'Il menu è una sovrapposizione fissa sotto l\'header: nel telaio si taglia alla finestra. Da md, a menu aperto, il comando diventa «Chiudi», come su posteitaliane.it.'],
        ] },
        { type: 'table', rows: [
          ['Menu drilldown', 'Menu', 'navigazione del sito per livelli'],
          ['Card mini dentro un livello', 'Menu', 'contenuti in evidenza nel menu'],
          ['Pannello «I nostri siti»', 'tutte le pagine, dalla barra federata', 'i siti del gruppo'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Le card mini vivono solo nei livelli del menu.',
          'Dalla produzione — Nel prototipo di posteitaliane.it niente card mini: il sito non le ha.',
        ]] },
        { type: 'buone', items: [
          'Le voci vanno negli slot dei livelli (`layer-1`, `layer-2`, `layer-3`); i livelli che non servono si spengono con `has-layer-2` e `has-layer-3`.',
          'Il pannello nel telaio è alto quanto la finestra meno l\'header: sotto non ricompare la pagina.',
        ] },
      ] },
    ],
  },
  {
    key: 'sidebar', page: NAV, section: '17941:48347', name: 'guide · sidebar', title: 'Sidebar',
    lead: 'La colonna laterale delle foglie. Nel kit sono gli oggetti contestuali: menu della sezione, blocco di testo e condivisione. `mod-contextual` li mette insieme e `mod-nav-v` (Content sections) è la navigazione verticale; qui stanno le parti: voci, intestazioni, condivisione.',
    classi: '.contextual-wrap · .contextual-object · .contextual-menu-items · .contextual-menu-item-active · .contextual-share',
    moduli: 'mod-contextual, mod-nav-v',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Breakpoint', 'Da lg il menu contestuale è sempre visibile nella spalla; sotto lg si raccoglie in una tendina con il titolo e la chevron, e l\'ordine degli oggetti si inverte. La tendina si disegna anche aperta, accanto al telaio chiuso (decisione del 26/09).'],
          ['Condivisione', 'Due forme: una riga di bottoni-icona (Manager, Menu) e una colonna con le etichette (Educazione finanziaria). In Figma è `has-caption`.'],
        ] },
        { type: 'table', rows: [
          ['Spalla con menu e condivisione', 'Foglia Educazione finanziaria, Foglia Manager, Menu', 'navigare dentro la sezione'],
          ['Oggetto di testo', 'Foglia Comunicato (vetrina Contextual)', 'contatti e riferimenti'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — La voce della pagina corrente è quella attiva (`.contextual-menu-item-active`).',
          'Dal kit HTML — Non spostare nella spalla il contenuto principale: gli oggetti contestuali sono di supporto (vetrina Contextual).',
        ]] },
        { type: 'buone', items: [
          'Le tre parti di `mod-contextual` si spengono con `has-menu`, `has-text` e `has-share`.',
          '`breakpoint` sceglie la forma: `xs` (tendina) sotto lg, `lg` da lg.',
        ] },
      ] },
    ],
  },
  {
    key: 'tabs', page: NAV, section: '17941:48348', name: 'guide · tabs and breadcrumbs', title: 'Tabs and breadcrumbs',
    lead: 'Navigazione dentro una pagina e posizione nel sito. `.atom-nav-tabs` è la barra a tab, `.atom-intestazione-tab-item` la singola tab, `.atom-list-toggle` la variante a bottoni; `.atom-breadcrumbs` è la briciola.',
    classi: '.nav-tabs · .tab-pane · .scroll-content-x · .mode-center · .list-toggle · .list-toggle-evidence · nav > ol.breadcrumb · .breadcrumb-*-trim-a · data-trim',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Tab', 'Quando non ci sta la barra scorre in orizzontale (`.scroll-content-x`) e sui piccoli schermi riporta al centro la voce scelta (`.mode-center`). Il testo delle tab è, con il titolo dell\'intro, l\'unico che cambia dimensione con la banda (tavola qui sotto).'],
          ['Briciola', 'La prima voce non è la home ma il primo livello della sezione, e l\'ultima non si scrive: sotto c\'è già il titolo. Dal quarto livello la voce centrale si può accorciare (trim); torna intera al passaggio e al fuoco (vetrina Paths).'],
        ] },
        { type: 'table', rows: [
          ['Tab con contenuti', 'Homepage', 'contenuti alternativi nello stesso spazio'],
          ['Toggle con l\'icona sulla scelta', 'Homepage', 'scegliere cosa mostra un carosello'],
          ['Briciola', 'Foglia Comunicato, Foglia Manager, Menu', 'il percorso della pagina'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — La briciola parte dal primo livello della sezione e si ferma prima della pagina corrente.',
          'Dal kit HTML — Non ripetere nella briciola il titolo della pagina.',
        ]] },
        { type: 'buone', items: [
          'Il livello accorciato si sceglie sul livello (`.atom-pill type=crumb-trim`), non sulla briciola.',
          'I livelli III e IV si accendono con `has-level-III` e `has-level-IV`.',
          'La chevron di una tab si accende con `has-dropdown` solo dove la tab apre un menu.',
        ] },
      ] },
    ],
  },
  {
    key: 'pager', page: NAV, section: '17941:48349', name: 'guide · pager and rail', title: 'Pager and rail',
    lead: 'Due navigazioni orizzontali. `comp-navigazione-pager` è la paginazione del kit, una fila di tondi numerati (`.atom-page-item`); `comp-navigazione-rail` è la fila di bottoni scorrevoli, usata anche per i filtri di Comunicati.',
    classi: 'nav > ul.pagination · li.page-item · .btn-cta.btn-sm · .swiper-scroll-buttons',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Paginazione', 'La pagina corrente è piena, le altre trasparenti; `.disabled` spegne una voce come un bottone. Il `nav` porta un\'etichetta che dice cosa si pagina, per esempio «Pagine di risultato» (vetrina Paths).'],
          ['Rail', 'I bottoni stanno in uno Swiper: quando non ci stanno la fila scorre (`overflow`) e compaiono le frecce. `form=filters` è la forma dei filtri di Comunicati, `swiper` quella della vetrina.'],
        ] },
        { type: 'table', rows: [
          ['Paginazione', 'nessuna delle dieci pagine: solo la vetrina Paths', 'liste lunghe e risultati'],
          ['Rail di filtri', 'Comunicati', 'filtri a bottoni sopra la lista'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — La paginazione sta in un `nav` con un\'etichetta: così si distingue dagli altri `nav` della pagina.',
          'Raccomandazione — Non usare la paginazione per sfogliare un carosello: lì ci sono i controlli del carosello.',
        ]] },
        { type: 'buone', items: [
          'Le pagine sono istanze di `.atom-page-item` nello slot: se ne mettono quante ne servono.',
          'Le frecce della paginazione si spengono con `has-arrows`.',
        ] },
      ] },
    ],
  },
  {
    key: 'carousel-controls', page: NAV, section: '17941:48350', name: 'guide · carousel controls', title: 'Carousel controls',
    lead: 'La riga sotto i caroselli: CTA, puntini, frecce e pausa. `.atom-card-carousel-controls` è la riga intera; le parti sono `.atom-dots` e `.atom-dot` (i puntini), `.atom-rail-controls` (le frecce), `.atom-autoplay-control` (pausa e avvio) e `.atom-thumbnail`, la miniatura della gallery.',
    classi: '.swiper-action · .swiper-pagination · .swiper-btn-prev · .swiper-btn-next · autoplay · .swiper-thumbs',
    moduli: 'mod-cardset-carousel, mod-gallery',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Breakpoint', 'Sotto md i controlli sono due righe: la CTA sopra, frecce e autoplay sotto; da md stanno su una riga. I puntini sono fuori dal flusso: non spostano niente.'],
          ['Quando spariscono', 'Se le card non superano le slide visibili Swiper toglie frecce e puntini; senza CTA sparisce tutta la riga. Nella gallery le miniature ci sono solo da md (vetrina Carousel).'],
        ] },
        { type: 'table', rows: [
          ['Controlli con CTA', 'Homepage, Sub-home, foglie', 'la maggior parte dei caroselli'],
          ['Miniature', 'Foglia Educazione finanziaria (gallery)', 'scegliere una foto'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Le frecce sono le frecce del set di icone (001a, 001b), non i chevron.',
          'Dal kit HTML — Non lasciare frecce e puntini su un carosello che non scorre: Swiper li nasconde.',
        ]] },
        { type: 'buone', items: [
          'La riga si compone con `has-CTA`, `has-carousel-controls`, `show-dots` e `has-thumbs`; la banda con `breakpoint` (`xs` sotto md, `md` da md).',
          'Il puntino attivo e quanti puntini sono le varianti `active` e `of` di `.atom-dots`.',
        ] },
      ] },
    ],
  },
  // ---------------------------------------------------------------- Overlays
  {
    key: 'modal', page: OVER, section: '18460:108', name: 'guide · modal', title: 'Modal',
    lead: 'La finestra modale di Bootstrap con il contenuto del kit. `mod-modal` ha due forme: `content` per il testo (il corpo è un blocco `.content`) e `image` per foto e media. I telai accanto mostrano le due forme alle tele.',
    classi: '.modal · .modal-dialog · .modal-content · .modal-dialog-centered · .modal-dialog-scrollable · .modal-sm · .modal-lg · .modal-xl · .modal-fullscreen · data-bs-backdrop="static"',
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Quando', 'Per contenuti che chiedono attenzione senza lasciare la pagina: testi, conferme, form, gallerie e video (vetrina Modal).'],
          ['Breakpoint', 'La modale si adatta alla finestra; `.modal-fullscreen` (anche solo sotto una banda, `-md-down`) la porta a tutto schermo, utile per gallerie e mappe.'],
        ] },
        { type: 'table', rows: [
          ['Modale di testo', 'nessuna delle dieci pagine: solo la vetrina Modal', 'approfondimenti e conferme'],
          ['Modale con immagine', 'nessuna delle dieci pagine: solo la vetrina Modal', 'foto e media'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Dal kit HTML — Il testo nella modale usa il `.content` delle pagine: stessi titoli, `.lead` e `.fs-base`.',
          'Dal kit HTML — Non bloccare la chiusura (`data-bs-backdrop="static"`) se non c\'è un\'azione che l\'utente deve per forza completare.',
        ]] },
        { type: 'buone', items: [ 'Il piè della modale si spegne con `has-footer`; il corpo è uno slot.' ] },
      ] },
    ],
  },

  // ---------------------------------------------------------------- schede esistenti (ex Foundations 06-11)
  {
    key: 'button', page: ACTION, sheet: '17897:4122', name: 'guide · button',
    edits: {
      '18317:168812': 'Button',
      '16496:77112': 'Utilizzo',
      '18663:1418': 'Anatomia',
      '16496:77171': 'Tipologie',
      '16496:77225': 'Taglie',
      '16496:77284': 'Stati',
      '16496:77348': 'ℹ',
      '16496:77355': 'Da fare, da evitare',
      '18317:168813': 'Il bottone del kit: `.btn` con le sue classi `btn-*`. Sei tipi, due taglie e la forma tonda di sola icona (`.btn-cta`). Con un\'etichetta nel kit è un link `<a>`, il tondo senza etichetta un `<button>`. Il tondo con il numero della paginazione non è un bottone: è `.atom-page-item`.',
      '16496:77117': 'Per un\'azione o un rimando esplicito. Nel kit il bottone chiude card, intestazioni di fascia, intro e visual, e fa i controlli dei caroselli.',
      '16496:77120': 'Per un rimando dentro la prosa va il link del testo. Per scegliere fra opzioni (filtri, periodi) il kit usa i toggle della form (`.btn-check`), non bottoni sciolti.',
      '16496:77123': 'Nelle dieci pagine del kit il tipo più usato è `link` (110 volte, quasi sempre `btn-sm`, in fondo alle card); poi `primary-accent` (39: sono le frecce tonde dei caroselli) e `secondary` (31: CTA dei caroselli e delle intro). `primary` compare 5 volte, `primary-basic` solo in vetrina.',
      '16496:77196': 'Nel kit',
      '16496:77199': 'Blu pieno. Raro nelle pagine: nei visual e in un carosello.',
      '16496:77203': 'Giallo pieno. Nelle pagine è quasi sempre il tondo delle frecce dei caroselli.',
      '16496:77207': 'Bianco. Solo in vetrina.',
      '16496:77211': 'Bordato su fondo trasparente: la CTA dei caroselli e delle intro.',
      '16496:77215': 'Trasparente, senza bordo. Nelle pagine è il tondo di pausa e avvio dei caroselli.',
      '16496:77219': 'Solo testo, sottolineato al passaggio: il rimando in fondo alle card.',
      '16496:77231': 'default',
      '16496:77234': 'sm (`.btn-sm`)',
      '18358:92371': 'icon-only (`.btn-cta`)',
      '18358:92381': 'icon-only sm',
      '16496:77343': 'Cambia il fondo, non si sovrappone un velo. In tema scuro l\'hover segue la library e non il Bootstrap di serie che il kit eredita (decisione del 24/09).',
      '16496:77346': 'Da disabilitati i sei tipi hanno la stessa resa, in chiaro e in scuro: il tipo non si riconosce più. È il kit a farlo.',
      '16496:77349': 'Tema scuro: nel kit `data-bs-theme="dark"` sul contenitore porta i bottoni su fondo scuro. In Figma si appunta il modo dark di Theme sul frame che li contiene; non si sceglie un altro tipo.',
      '16496:77361': 'Raccomandazione — Un solo bottone pieno per area, affiancato da un secondary per l\'azione alternativa.',
      '16496:77365': 'Raccomandazione — Due bottoni pieni nella stessa vista non dicono quale azione conta di più.',
      // anatomia
      '18663:1491': '`.btn`, alto per dichiarazione (non per padding) nelle due taglie. Senza etichetta (`icon-only`) è il tondo `.btn-cta`.',
      '18663:1494': 'Icona del set della library, scelta con `icon-type` e accesa con `has-leading-icon`. Prende il colore dell\'etichetta.',
      '18663:1497': 'Una riga: il `.btn` ha l\'altezza dichiarata, e un\'etichetta troppo lunga esce dal bordo invece di andare a capo.',
      '18663:1500': 'La stessa icona dopo l\'etichetta (`has-trailing-icon`). Il lato non dipende dall\'etichetta: «Approfondisci» nel kit ha l\'icona finale 19 volte e quella iniziale 5.',
      '18663:1503': 'Solo `secondary` ha il bordo, compreso nella misura del bottone. `primary` e `primary-accent` sono pieni.',
    },
    remove: ['16496:77235'], // la tabella di specifica di «Dimensioni»: valori da inspect
    chapters: [
      { before: 'Do / Don\'t', title: 'Dove si usa', lead: 'Contato sul DOM delle dieci pagine del kit HTML.', blocks: [
        { type: 'table', rows: [
          ['link · sm', 'nove pagine su dieci (110)', 'il rimando in fondo alle card, nella spalla e nelle intestazioni di fascia'],
          ['primary-accent · icon-only', 'Homepage, Sub-home, foglie (34)', 'le frecce dei caroselli'],
          ['secondary', 'Comunicati, Homepage, Sub-home, foglie (31)', 'la CTA dei caroselli e delle intro'],
          ['tertiary · icon-only', 'Homepage, Sub-home, foglie (10)', 'pausa e avvio dei caroselli'],
          ['primary', 'Homepage, Comunicati, Educazione finanziaria (5)', 'i visual e un carosello'],
        ] },
      ] },
      { title: 'Buone pratiche', lead: DA_FARE, blocks: [
        { type: 'buone', items: [
          'Decisione del 28/09 — In primary e secondary l\'icona non è obbligatoria e si mette solo se serve davvero: la freccia che ripete «vai avanti» non serve.',
          'Il tipo è la classe del kit: si sceglie il tipo, non si ricolora un bottone.',
          'L\'icona si sceglie con `icon-type` e il lato con `has-leading-icon`/`has-trailing-icon`: non si staccano le istanze.',
          'Le frecce dei caroselli sono le frecce del set (001a, 001b), non i chevron.',
        ] },
      ] },
    ],
  },
  {
    key: 'cards', page: DISPLAY, sheet: '16315:119374', name: 'guide · cards',
    edits: {
      '16315:119380': 'Cards',
      '18655:1334': 'Anatomia',
      '16315:119381': 'Le card del kit: un contenitore che raggruppa i contenuti per righe (`.card-wrap`) e non ha margini propri. Sette componenti: la card simple nelle sue configurazioni (`comp-card-simple-text`, `comp-card-simple-reactive` con la foto, `comp-card-link` per il download), la card ritratto, la card icona, la card mini del menu e la card picture.',
      '18655:1447': '`.card`: fondo, ombra e raggio li porta il componente; `elevation=none` toglie l\'ombra. Senza piè di pagina il corpo ha lo stesso respiro sui quattro lati.',
      '18655:1450': 'La data (`.card-date`) e il tag con il pallino, sulla stessa riga; si spengono insieme con `has-meta`.',
      '18655:1453': '`.card-title`. Nella card reattiva il titolo può essere la CTA stessa (`CTA-position=title`): allora va a capo come un link.',
      '18655:1456': '`.card-text`, l\'abstract, facoltativo (`has-abstract`). Il kit non lo tronca: va a capo quante righe servono.',
      '18655:1459': 'Uno o due link nel `.card-footer` (`has-1st-CTA`, `has-2nd-CTA`), in colonna o in riga (`cta-direction`). Quando le card si pareggiano resta in fondo.',
      '18655:1462': '`.picture-wrap` in testa alla card reattiva; il rapporto è l\'asse `img-ratio`.',
      '16315:119386': 'La card simple del kit: comunicati, news, eventi e download sono la stessa struttura con parti accese o spente.',
      '16315:119494': 'Card con icona o illustrazione, titolo e testo, per numeri e concetti sintetici. `size` porta tre cose insieme, come nel kit: la taglia dell\'icona, il livello del titolo e lo stile del testo.',
      '16315:119556': 'Card con la foto in testa: la foto scala con la card. La CTA sta in fondo o è il titolo stesso.',
      '16315:119659': 'Card verticale su foto per profili e contenuti visivi: nome e ruolo sopra un velo (`default`), senza velo con la CTA tonda in basso (`minimal`), o con una citazione (`quote`). Il rapporto è la classe `ratio-*` del kit.',
      '16315:119751': 'La `.card-mini` del kit, che compare solo nel menu drilldown: con icona, o con foto e bordo.',
      '18359:92042': 'La `.card-picture` del kit (solo in vetrina): la foto ha la stessa altezza a ogni banda e resta centrata, tagliata ai lati.',
    },
    chapters: [
      { title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Pareggio e griglia', 'Nel kit le card non hanno margini: lo spazio lo danno la griglia (`.row g-4`) o il carosello. Decisione del 24/09: in file e griglie le card si pareggiano in altezza e non lasciano buchi a destra, anche dove il kit da solo non lo fa.'],
          ['Breakpoint', 'La card non cambia forma con la banda: cambia la larghezza della colonna. Card ritratto e card icona hanno una larghezza massima propria e sulle bande larghe restano più strette della slide.'],
        ] },
        { type: 'table', rows: [
          ['Card simple (news, comunicati, eventi)', 'tutte le pagine tranne Footer (oltre 100)', 'la card di base'],
          ['Card reattiva, con la foto', 'Homepage, Sub-home Sostenibilità, Educazione finanziaria, Customer Experience', 'contenuti con immagine'],
          ['Card download', 'Foglia Customer Experience', 'documenti da scaricare'],
          ['Card icona', 'Homepage, Sub-home Sostenibilità e Investitori, Customer Experience', 'numeri e concetti sintetici'],
          ['Card ritratto', 'Homepage', 'persone e profili'],
          ['Card mini', 'Menu', 'contenuti in evidenza nel menu'],
          ['Card picture', 'solo vetrina', 'foto ad altezza costante'],
        ] },
      ] },
      { title: 'Da fare, da evitare', lead: DA_FARE, blocks: [
        { type: 'dodont', pairs: [[
          'Decisione del 24/09 — In una fila le card hanno la stessa altezza e i link in fondo.',
          'Dal kit HTML — Non troncare titoli e abstract con i puntini: il kit non ha troncamenti, il testo va a capo.',
        ]] },
        { type: 'buone', items: [
          'Si parte dalla card simple e si accendono le parti che servono (meta, logo, abstract, CTA), invece di cercare un componente per ogni configurazione (vetrina Cards).',
          'Nella card ritratto tutta la card è cliccabile (`.stretched-link`): un\'azione sola per card.',
          'Il fondo colorato (blu o giallo) e il tema scuro sono due cose diverse: il colore è il riempimento dell\'istanza, il tema il modo di Theme sul contenitore.',
        ] },
      ] },
    ],
  },
  {
    key: 'fields', page: INPUT, sheet: '17897:4124', name: 'guide · fields',
    edits: {
      '18318:1254': 'Fields',
      '18663:91140': 'Anatomia',
      '16496:77920': 'Varianti',
      '16496:77961': 'Da fare, da evitare',
      '18318:1255': 'Il campo di testo del form del kit (`.form-control`), in stile Material: solo il bordo inferiore, l\'etichetta sopra e il testo di supporto sotto. Prefisso e suffisso sono gli addon di Bootstrap (`.input-group-text`). Nella stessa section: la ricerca e la select.',
      '18663:91229': '`.form-label`, sempre sopra il campo. Negli stati prende l\'icona di stato a sinistra.',
      '18663:91232': '`.input-group-text` prima del valore (`prefix/suffix=prefix`).',
      '18663:91235': 'Una riga sola: un `input` non va a capo, il testo lungo lo taglia il campo.',
      '18663:91238': '`.form-text`, facoltativo (`has-supporting-text`). Negli stati diventa il messaggio di errore, di avviso o di conferma.',
      '18663:91241': '`.form-control` con il solo bordo inferiore. Fuoco e disabilitato cambiano lo spessore del bordo; errore e conferma solo il colore.',
      '16496:77945': 'Ricerca',
      '18274:1790': 'Select',
      '16496:77966': 'Dal kit HTML — L\'etichetta sta sopra il campo e il messaggio sotto: negli stati è il messaggio a dire cosa non va, non solo il colore.',
      '16496:77969': 'Dal kit HTML — Non segnalare l\'errore ispessendo il bordo: l\'errore lo porta il colore; il bordo più spesso è solo del fuoco e del disabilitato.',
    },
    chapters: [
      { before: 'Do / Don\'t', title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Stati', 'Sette stati: default, fuoco, errore, avviso, valido, sola lettura, disabilitato. Il disabilitato non sbiadisce: bordo tratteggiato e testo grigio, a piena opacità. I colori di stato sono quelli del DLS anche dove il kit usa quelli di Bootstrap (decisione del 24/09).'],
          ['Breakpoint', 'Il campo non cambia con la banda. In un form in riga (`.col-auto`, `.row-cols-*-auto`) i campi si affiancano e si impilano con la griglia (vetrina Form).'],
        ] },
        { type: 'text', items: [
          ['Ricerca', 'La ricerca del kit (`.input-search`, in Comunicati) è una pillola chiusa con il bottone tondo dentro: a fuoco il bordo non cambia, compare l\'anello del fuoco.'],
          ['Select', 'La select (`.form-select`) ha gli stati del campo, con la chevron che prende il colore dello stato.'],
        ] },
        { type: 'table', rows: [
          ['Campi e select di filtro', 'Comunicati', 'i filtri della lista'],
          ['Ricerca', 'Comunicati', 'cercare nella lista'],
          ['Form con gli stati', 'solo la vetrina Form', 'moduli di contatto e richiesta'],
        ] },
      ] },
      { title: 'Buone pratiche', blocks: [
        { type: 'buone', items: [
          'Valore o segnaposto è l\'asse `content`, lo stato è `status`: non si ricolorano le istanze.',
          'In un campo stretto il segnaposto lungo non va a capo: si accorcia il testo o si allarga la colonna.',
          'Sola lettura e disabilitato sono diversi: il primo si legge e si copia, il secondo no.',
        ] },
      ] },
    ],
  },
  {
    key: 'textarea', page: INPUT, sheet: '17897:4125', name: 'guide · textarea',
    edits: {
      '18318:1266': 'Textarea',
      '18657:1376': 'Anatomia',
      '16496:78195': 'Stati',
      '16496:78214': 'Da fare, da evitare',
      '18657:1455': '`.form-label`, sopra il campo, come nel campo input.',
      '18657:1458': '`textarea.form-control`: a differenza dell\'input ha il bordo sui quattro lati e gli angoli arrotondati. Stati e colori sono quelli dell\'input.',
      '18657:1461': 'Il testo va a capo e il campo cresce con le righe; l\'esempio del kit ne ha tre.',
      '18657:1464': '`.form-text`, facoltativo (`has-supporting-text`). Negli stati diventa il messaggio di errore, di avviso o di conferma.',
      '16496:78219': 'Dal kit HTML — Per testi di più righe, come le note di una richiesta. Stati e colori sono quelli del campo input.',
      '16496:78222': 'Dal kit HTML — Non usarla per un valore di una riga: lì va il campo input.',
    },
    chapters: [
      { before: 'Do / Don\'t', title: 'Dove si usa', lead: 'Contato sul DOM delle dieci pagine del kit HTML.', blocks: [
        { type: 'table', rows: [ ['Note in una form', 'nessuna delle dieci pagine: solo la vetrina Form (form generica)', 'testo libero'] ] },
      ] },
    ],
  },
  {
    key: 'selection', page: INPUT, sheet: '17897:4126', name: 'guide · selection controls',
    edits: {
      '18318:1275': 'Selection controls',
      '18657:91099': 'Anatomia',
      '16496:78270': 'Varianti',
      '18358:92861': 'Stati',
      '16496:78289': 'Da fare, da evitare',
      '16496:78294': 'Dal kit HTML — Radio per una scelta fra opzioni che si escludono, checkbox per scelte indipendenti.',
      '16496:78297': 'Dal kit HTML — Non rendere il disabilitato con un colore: nel kit controllo ed etichetta sbiadiscono insieme.',
      '18657:91193': 'Il titolo del gruppo: `legend.form-label` in un `fieldset`.',
      '18657:91196': '`.form-check-input`. La radio scelta è un cerchio bianco con il pallino colorato; la checkbox scelta si riempie. Il blu è quello dei controlli di selezione, non quello dei bottoni. Da disabilitati controllo ed etichetta sbiadiscono insieme.',
      '18657:91199': '`.form-check-label`, a destra del controllo: è la proprietà `value` della voce.',
      '18657:91202': 'Le voci in colonna, o in riga con `form-check-inline` (asse `orientation`).',
    },
    chapters: [
      { before: 'Do / Don\'t', title: 'Uso e breakpoint', lead: USO, blocks: [
        { type: 'text', items: [
          ['Radio o checkbox', 'Radio per una scelta sola in un gruppo, checkbox per più scelte o per un sì/no. Nel kit i filtri a bottoni (toggle) sono radio e checkbox nascoste dietro un bottone (`.btn-check`, vetrina Form).'],
          ['Breakpoint', 'Il gruppo non cambia con la banda: in riga le voci vanno a capo quando non ci stanno.'],
        ] },
        { type: 'table', rows: [
          ['Gruppi di radio e checkbox', 'nessuna delle dieci pagine: solo la vetrina Form', 'scelte in un modulo'],
          ['Toggle a bottoni (`.btn-check`)', 'Comunicati (15)', 'filtri della lista'],
        ] },
      ] },
    ],
  },
];
