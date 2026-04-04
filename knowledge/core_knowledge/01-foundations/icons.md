---
chapter: "01-foundations/icons"
title: "Icons"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss
  - posteit-digital-corporate/dist/assets/core/images/iconset/
  - posteit-digital-corporate/dist/includes/object/card-icon-01.html
  - posteit-digital-corporate/dist/includes/object/card-icon-02.html
  - posteit-digital-corporate/dist/includes/object/card-icon-03.shtml
  - posteit-digital-corporate/dist/includes/header/navbar-section-default.html
  - posteit-digital-corporate/dist/includes/footer/footer-section-info.html
  - posteit-digital-corporate/dist/includes/navigation/drilldown-menu.html
figma-source: "UI-Library---Corporate (QWgXy1MfSjIrA8SHMT6Snk)"
figma-read: "2026-04-03 — metadata pagina Icone CTA letto via MCP Figma desktop"
figma-nodes:
  pagina-icone-cta-id: "14320:61525"
  icon-list-frame: "14320:61526"
  icon-categories-frame: "14320:61529"
---

## Sommario

Il DS Corporate usa un **iconset proprietario Poste Italiane** distribuito come SVG sprite (`sprite.svg`) e file SVG individuali — **non Bootstrap Icons**. Le icone vengono incluse sempre tramite `<span class="icon">` + `<svg><use>` (SVG sprite reference). Sono previste 2 classi di dimensione esplicita (`.icon-l`, `.icon-xl`) con default a 24px, 8 classi colore semantico/brand, e 4 varianti round con background colorato.

---

## Table of Contents

- [Sistema icone — iconset proprietario](#sistema-icone--iconset-proprietario)
- [Classe base `.icon`](#classe-base-icon)
- [Dimensioni](#dimensioni)
- [Colori icona](#colori-icona)
- [Varianti round](#varianti-round)
- [Pattern HTML effettivi](#pattern-html-effettivi)
- [Convenzioni di naming iconset](#convenzioni-di-naming-iconset)
- [Token Figma](#token-figma)
- [Delta Kit ↔ Figma](#delta-kit--figma)

---

## Sistema icone — iconset proprietario

Il kit **non usa Bootstrap Icons** (`bi-*`). Usa un iconset SVG proprietario Poste Italiane con due modalità di distribuzione:

### 1. SVG Sprite (metodo principale)
`/dist/assets/core/images/iconset/sprite.svg` — file sprite aggregato.

Inclusione: `<svg><use href="…/sprite.svg#[nome-icona]"></use></svg>`

### 2. SVG individuali
File `.svg` singoli in `/dist/assets/core/images/iconset/` — oltre 150 file.
Usati principalmente come `background-image` in CSS (es. accordion toggle, blockquote).

```scss
// Esempio da _base-element.scss
--bs-accordion-btn-icon: url(/dist/assets/core/images/iconset/019a-plus-m-primary33.svg);
--bs-accordion-btn-active-icon: url(/dist/assets/core/images/iconset/020a-minus-m-primary33.svg);
background-image: url(/dist/assets/core/images/generic/icon-blockquote.svg);
```

### Note su Bootstrap Icons
`_utilities.scss` **non contiene** alcun riferimento a icone. Non c'è uso di classi `.bi-*` nei file include esaminati. Bootstrap Icons è probabilmente installato come dipendenza ma non usato nel sistema corporativo.

---

## Classe base `.icon`

Definita in `_base-element.scss`:

```scss
.icon {
  display: inline-block;
  vertical-align: middle;
  height: 1.5rem;   // 24px — dimensione default
  width: 1.5rem;    // 24px

  & img,
  & svg {
    height: 1.5rem;  // 24px
    width: 1.5rem;   // 24px
  }
}
```

**Dimensione default: 24px × 24px.**

Il wrapper `<span class="icon">` è il pattern obbligatorio per tutte le icone nel kit. Le icone non vengono mai inserite direttamente senza questo wrapper.

---

## Dimensioni

| Classe | Dimensione | px | Uso tipico |
|--------|-----------|-----|-----------|
| *(default)* | 1.5rem | 24px | Bottoni, link, nav, inline |
| `.icon-l` | 4rem | 64px | Card icon, drilldown menu, immagini decorative |
| `.icon-xl` | 6rem | 96px | Card icon illustrative (infografiche, statistiche) |

```scss
&.icon-l {
  height: 4rem;    // 64px
  width: 4rem;
  & img, & svg { height: 4rem; width: 4rem; }
}

&.icon-xl {
  height: 6rem;    // 96px
  width: 6rem;
  & img, & svg { height: 6rem; width: 6rem; }
}
```

> **Classi non presenti:** `.icon-xs`, `.icon-sm`, `.icon-md` — queste classi non esistono nel kit. Le dimensioni sono solo: default (24px), `.icon-l` (64px), `.icon-xl` (96px).

---

## Colori icona

Le classi colore si applicano a `.icon` e propagano `fill` e `color` all'`<svg>` interno.

### Colori semantici

| Classe | Proprietà | Valore SCSS | Hex | Uso |
|--------|-----------|------------|-----|-----|
| `.icon-primary` | fill + color | `$color_primary_33` | `#0047bb` | Azione primaria, link |
| `.icon-success` | fill + color | `$color_green_40` | `#006d36` | Successo, conferma |
| `.icon-warning` | fill + color | `$color_orange_40` | `#df7400` | Avviso, attenzione |
| `.icon-error` | fill + color | `$color_red_40` | `#ba1b1b` | Errore, danger |
| `.icon-disabled` | fill + color | `$color_neutral_80` | `#c6c6c9` | Stato disabilitato |

### Colori brand

| Classe | Proprietà | Valore SCSS | Hex | Uso |
|--------|-----------|------------|-----|-----|
| `.icon-black` | fill svg | `$color_neutral_10` | `#1a1c1e` | Icone su sfondo chiaro |
| `.icon-blue` | fill svg | `$color_primary_25` | `#03338f` | Blu corporate scuro |
| `.icon-white` | fill svg | `#fff` | `#ffffff` | Icone su sfondo scuro/colored |

```scss
// Pattern SCSS
&.icon-primary,
&.icon-primary svg {
  fill: $color_primary_33;
  color: $color_primary_33;
}
```

---

## Varianti round

`.icon-round` crea un contenitore circolare con sfondo colorato attorno all'icona.

```scss
.icon.icon-round {
  width: 2rem;          // 32px
  height: 2rem;         // 32px
  border-radius: 50%;   // cerchio perfetto
  padding: 0.25rem;     // 4px — riduce l'icona interna a ~24px
  display: flex;
  align-items: center;
  justify-content: center;
}
```

**Dimensione contenitore round: 32px × 32px** (icona interna ~24px).

### Background variants

| Classe | Background SCSS | Hex | Uso tipico |
|--------|----------------|-----|-----------|
| `.icon-round-yellow` | `$color_secondary_95` | `#fff47e` | Navbar (menu, search) — colore brand primario Poste |
| `.icon-round-cyan` | `$color_primary_97` | `#f2f8ff` | Sfondo neutro azzurro |
| `.icon-round-blue` | `$color_primary_33` | `#0047bb` | Footer social links (Facebook, Twitter, LinkedIn, YouTube, Instagram) |
| `.icon-round-white` | `#fff` | `#ffffff` | Icone su sfondo colorato |

> **`.icon-round-xs-trasparent`** — classe rilevata nel markup della navbar (`icon icon-round icon-round-yellow icon-round-xs-trasparent`) ma **non definita in `_base-element.scss`**. Probabilmente gestita altrove o residuale.

---

## Pattern HTML effettivi

### Pattern 1 — Icona inline in bottone (più comune)

```html
<a class="btn btn-icon btn-sm btn-link" href="#">
  <span class="icon">
    <svg focusable="false">
      <title>Lorem ipsum</title>
      <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"
           href="/dist/assets/core/images/iconset/sprite.svg#001b-arrow-forward-m"></use>
    </svg>
  </span>
  Approfondisci
</a>
```

*File: `card-simple-01.shtml`, `card-download-01.shtml`, `drilldown-menu.html`*

### Pattern 2 — Icona grande illustrativa (card-icon)

```html
<!-- Con SVG inline completo (illustrazione custom) -->
<span class="icon icon-xl">
  <svg xmlns="http://www.w3.org/2000/svg" width="97" height="96" viewBox="0 0 97 96" fill="none" aria-hidden="true">
    <!-- paths illustrativi -->
  </svg>
</span>

<!-- Con sprite reference -->
<span class="icon icon-blue icon-l">
  <svg focusable="false">
    <title>Lorem ipsum</title>
    <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m"
         href="/dist/assets/core/images/iconset/sprite.svg#042a-panorama-m"></use>
  </svg>
</span>
```

*File: `card-icon-03.shtml` (inline SVG), `card-icon-01.html` (sprite)*

### Pattern 3 — Icona round (navbar, footer social)

```html
<!-- Navbar — menu burger -->
<span class="icon icon-round icon-round-yellow">
  <svg focusable="false">
    <title>Menu di navigazione</title>
    <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#034a-menu-m"></use>
  </svg>
</span>

<!-- Footer — social link -->
<span class="icon icon-round icon-round-blue">
  <a title="Visita il nostro canale FaceBook, in una nuova finestra del browser" href="…">
    <!-- contenuto link -->
  </a>
</span>
```

*File: `navbar-section-default.html`, `footer-section-info.html`*

### Pattern 4 — Icona da file immagine (non sprite)

```html
<!-- Con <img> — immagine decorativa custom -->
<span class="icon icon-l">
  <img src="/dist/assets/core/images/generic/icon-pilastri-experience.svg" alt="lorem ipsum"/>
</span>
```

*File: `drilldown-menu.html`*

---

## Convenzioni di naming iconset

Il naming dei file SVG segue la convenzione:

`[NNN][variante]-[nome-icona]-[taglia]-[colore].svg`

Dove:
- `NNN` = numero progressivo a 3 cifre (es. `001`, `034`, `507`)
- `variante` = `a` (default), `b` (alternativa)
- `nome-icona` = slug dell'icona (es. `arrow-forward`, `menu`, `search`)
- `taglia` = `m` (medium, 24px standard) o `c` (custom/colored)
- `colore` (opzionale) = `primary33`, `neutral100` — indica la variante cromatica

Esempi:
```
001b-arrow-forward-m.svg          → freccia avanti, taglia m, colore default
034a-menu-m-neutral100.svg        → menu hamburger, taglia m, bianco
507a-linkedin-c-neutral100.svg    → LinkedIn logo, colored, bianco
```

Lo sprite `sprite.svg` aggrega tutte le icone — si referenzia con `#[nome-file-senza-estensione]`.

---

## Token Figma

Dal placeholder del knowledge base (token `atom-icon/*` nel file Figma corporate):

| Token Figma | Valore | SCSS/Kit corrispondente |
|-------------|--------|------------------------|
| `atom-icon/size/base` | 24px | `.icon` default (1.5rem) |
| `atom-icon/size/l` | 64px | `.icon-l` (4rem) |
| `atom-icon/default` | `#00297a` ($color_primary_20) | `.icon-blue` ($color_primary_25 = #03338f) — leggera divergenza |
| `atom-icon/lighter` | `#646568` | nessuna classe `.icon` diretta — simile a $color_neutral_40 (#5d5e61) |
| `atom-icon/active` | `#426fe4` | simile a $color_primary_50 (#4270e4) — `.icon-primary` hover state |

> Il token Figma `search_design_system` non era accessibile alla data di questa scan. I valori sopra sono derivati dal placeholder precedente + verifica di coerenza con `_variables.scss`.

---

## Icone CTA approvate (pagina "Icone CTA" — lettura 2026-04-03)

La pagina **Icone CTA** (`14320:61525`) contiene il set curato di icone approvate per l'uso nei CTA e bottoni. Naming convention: `{categoria}/{numero}{lettera}-{nome}-m` (size `m` = 24×24px).

| Categoria | ID icona | Descrizione |
|-----------|----------|-------------|
| `base` | `001b-arrow-forward-m` | Freccia avanti — CTA standard |
| `base` | `017a-file-download-m` | Download file |
| `base` | `025a-search-m` | Ricerca |
| `dettaglio` | `076a-description-m` | Documento/descrizione |
| `dettaglio` | `056a-play-arrow-m` | Play video |
| `dettaglio` | `083a-mail-m` | Email |
| `dettaglio` | `012a-calendar-month-m` | Calendario mese |
| `dettaglio` | `013a-today-m` | Calendario oggi |
| `dettaglio` | `022a-folder-open-m` | Cartella aperta |
| `dettaglio` | `043a-video-library-m` | Video library |
| `dettaglio` | `042a-panorama-m` | Immagine/panorama |

Icone presenti ma nascoste nel layer (non approvate per uso attivo): `file-upload`, `share`, `edit`, `expand-less`, `expand-more`, `read-mail`, `edit-calendar`, `photo-camera`, `help`, `delete`.

> Nota: il set `custom-ico` nella pagina Componenti include `ico-quote` e `ico-price-sensitive` — icone custom non appartenenti allo sprite standard.

---

## Delta Kit ↔ Figma

| # | Area | Kit (SCSS/HTML) | Figma | Direzione fix | Priorità |
|---|------|----------------|-------|---------------|----------|
| 1 | Taglia mancante: `.icon-sm` | Non esiste — solo default (24px), `.icon-l` (64px), `.icon-xl` (96px) | Placeholder cita solo `size/base` e `size/l` — coerente | Documentare l'assenza di sm/xs/md formalmente | 🟢 bassa |
| 2 | Colore `atom-icon/default` | `$color_primary_25` (#03338f) via `.icon-blue` | ✅ **CONFERMATO** via variabili MCP 2026-04-03: `atom-icon/default` = **#00297a** — divergenza confermata | Kit HTML è SoT → aggiornare Figma da #00297a a #03338f. Stesso problema del primary color (vedi design-tokens.md) | 🔴 alta |
| 3 | Colore `atom-icon/lighter` | Nessuna classe `.icon` mappa `#646568` | Token presente in Figma ma senza corrispondente SCSS | Aggiungere `.icon-lighter` o documentare come non implementato | 🟡 media |
| 4 | `.icon-round` — dimensione | 32px (2rem) | Verificare se Figma usa 32px o altra misura per i cerchi icona | Se diverge → allineare | 🟡 media |
| 5 | `.icon-round-xs-trasparent` | Classe nel HTML ma non in `_base-element.scss` | Non verificabile in Figma | Trovare definizione o rimuovere dal markup se obsoleta | 🔴 alta |
| 6 | SVG inline vs sprite | `card-icon-03.shtml` usa SVG inline completo (97×96px illustrazione) | In Figma le illustrazioni card sono probabilmente componenti separati (non icone) | Documentare la distinzione icona-sistema / illustrazione-decorativa | 🟡 media |
| 7 | Bootstrap Icons | Non usato nel kit Corporate | Non applicabile | Rimuovere dalla dipendenze se non serve, o documentare come non in uso | 🟢 bassa |
| 8 | `xlink:href` deprecato | Tutti i pattern usano sia `xlink:href` (deprecato) che `href` in parallelo | Non applicabile lato Figma | Rimuovere progressivamente `xlink:href` — mantenuto solo per compatibilità IE legacy | 🟡 media |
