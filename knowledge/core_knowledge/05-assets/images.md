---
chapter: "05-assets/images"
title: "Images"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - posteit-digital-corporate/dist/assets/core/images/
figma-source: "N/A"
---

## Sommario

Le immagini di sistema del DS Corporate sono organizzate in tre sottodirectory: `loghi/` (logo Poste e partner), `generic/` (placeholder, sfondi, icone tematiche), `iconset/` (sistema di icone SVG con sprite). Le immagini di contenuto (foto, illustrazioni editoriali) non fanno parte degli asset core e vengono referenziate come URL esterni (es. picsum.photos nei template demo).

---

## Table of Contents

- [Struttura directory](#struttura-directory)
- [Loghi](#loghi)
- [Generic — immagini di sistema](#generic--immagini-di-sistema)
- [Iconset — sistema icone SVG](#iconset--sistema-icone-svg)
- [Convenzioni di naming](#convenzioni-di-naming)
- [Come referenziare le immagini nell'HTML](#come-referenziare-le-immagini-nellhtml)
- [Immagini di contenuto nei template demo](#immagini-di-contenuto-nei-template-demo)

---

## Struttura directory

```
posteit-digital-corporate/dist/assets/core/images/
├── loghi/          ← loghi Poste e partner (PNG + SVG, con variante @2x)
├── generic/        ← placeholder, sfondi, icone tematiche SVG
└── iconset/        ← icone SVG singole + sprite.svg + sprite-viewer.html
```

---

## Loghi

**Directory:** `images/loghi/`

| File | Formato | Descrizione |
|------|---------|-------------|
| `posteitaliane.svg` | SVG | Logo Poste Italiane principale (vettoriale, uso standard) |
| `logo_posteitaliane.svg` | SVG | Variante logo (naming alternativo) |
| `logo-poste-italiane-medium.png` | PNG 1x | Logo Poste — versione raster media |
| `logo-poste-italiane-medium@2x.png` | PNG 2x | Logo Poste — retina |
| `logo-tg-poste.png` | PNG | Logo TG Poste (fedbar header) |
| `crescere-sostenibili.png` | PNG 1x | Logo/badge "Crescere Sostenibili" |
| `crescere-sostenibili@2x.png` | PNG 2x | Logo/badge "Crescere Sostenibili" — retina |
| `logo-top-employers.png` | PNG 1x | Certificazione Top Employers |
| `logo-top-employers@2x.png` | PNG 2x | Certificazione Top Employers — retina |
| `logo-top-employers-italy.png` | PNG | Variante Top Employers Italy |
| `logo-milano-cortina-2026.png` | PNG | Partner Milano Cortina 2026 |

**Formati usati:** SVG (preferito per scalabilità) e PNG con variante `@2x` per retina.

---

## Generic — immagini di sistema

**Directory:** `images/generic/`

### Placeholder e sfondi

| File | Formato | Uso |
|------|---------|-----|
| `bg-placeholder-chart.png` | PNG | Placeholder per grafici/chart nei moduli dati |
| `bg-section-pattern-01.jpg` | JPG | Pattern di sfondo per sezioni |
| `bg-swipercover-01-calendariofinanziario.jpg` | JPG | Cover per carousel calendario finanziario |

### Icone tematiche (pilastri strategici)

| File | Formato | Soggetto |
|------|---------|----------|
| `icon-pilastri-experience.svg` | SVG | Pilastro: Experience |
| `icon-pilastri-finanza.svg` | SVG | Pilastro: Finanza |
| `icon-pilastri-green.svg` | SVG | Pilastro: Green / Sostenibilità |
| `icon-pilastri-inclusione.svg` | SVG | Pilastro: Inclusione |
| `icon-pilastri-innovazione.svg` | SVG | Pilastro: Innovazione |
| `icon-pilastri-persone.svg` | SVG | Pilastro: Persone |
| `icon-pilastri-trasparenza.svg` | SVG | Pilastro: Trasparenza |
| `icon-pilastri-valore.svg` | SVG | Pilastro: Valore |

### Icone stato form

| File | Formato | Uso |
|------|---------|-----|
| `input-state-error.svg` | SVG | Indicatore errore su input/form |
| `input-state-success.svg` | SVG | Indicatore successo su input/form |
| `input-state-warning.svg` | SVG | Indicatore warning su input/form |

### Icone decorative

| File | Formato | Uso |
|------|---------|-----|
| `icon-blockquote.svg` | SVG | Virgolette decorative per blockquote |

---

## Iconset — sistema icone SVG

**Directory:** `images/iconset/`

Il sistema icone è composto da **SVG singoli** (per uso diretto via `<img>`) e da un **sprite SVG** (per uso via `<use>`).

### Sprite

| File | Descrizione |
|------|-------------|
| `sprite.svg` | Sprite SVG contenente tutte le icone come simboli (`<symbol id="...">`) |
| `sprite-viewer.html` | Utility HTML per visualizzare tutte le icone dello sprite |

### Naming convention icone singole

Pattern: `{ID}{variante}-{nome-descrittivo}-{size}-{colore}.svg`

```
000a-placeholder-c-neutral100.svg
034a-menu-m-primary33.svg
503a-facebook-c.svg
```

| Segmento | Valori | Significato |
|----------|--------|-------------|
| `{ID}` | `000`–`083` (UI), `500`–`508` (custom/brand) | Numero icona nel set |
| `{variante}` | `a`, `b`, `c` | Variante grafica della stessa icona (es. expand-more / expand-less) |
| `{nome}` | slug descrittivo | Nome semantico (es. `menu`, `search`, `arrow-forward`) |
| `{size}` | `m` (medium), `c` (custom/color) | Dimensione/tipo |
| `{colore}` | `primary33`, `neutral100` (o assente) | Variante colore pre-colorata |

**Tre varianti colore per ogni icona:**
- Senza suffisso colore → colore default (dark)
- `-primary33` → `$color_primary_33` (#0047bb, blu)
- `-neutral100` → `$color_neutral_100` (#fff, bianco, per sfondi scuri)

### Categorie icone (ID range)

| Range | Categoria |
|-------|-----------|
| `000` | Placeholder generico |
| `001`–`023` | Navigazione, azioni base (arrow, edit, close, check, warning, success, error, expand, navigate, calendar, add, remove, folder, drop-down) |
| `024`–`040` | Sicurezza, account, ricerca, orari, wallet, contatti, link, shipping (lock, account-circle, search, schedule, help, postal-office, shopping, apps, menu, logout, delete, import-contacts, call, phone-callback, link) |
| `041`–`059` | Media, documenti, tecnologia (wifi, panorama, video, print, calculate, shopping-bag, inventory, savings, confirmation, verified, forum, chat, priority, privacy, verified-user, play, pause, volume, audio) |
| `060`–`083` | Location, dispositivi, finanza, persone (pin-drop, edit-location, my-location, map, sim-card, phone-iphone, credit-card, redeem, face, euro, shipping, star, attach, photo-camera, videocam, qr-code, description, share, home, thumb-up, person, group, notifications, mail) |
| `500`–`508` | Icone brand/custom Poste (CAP, PuntoPoste, sportello, Facebook, Instagram, Twitter, YouTube, LinkedIn, ATM) |

---

## Convenzioni di naming

| Convenzione | Descrizione |
|-------------|-------------|
| `@2x` nel nome file | Variante retina 2× per PNG (es. `logo-poste-italiane-medium@2x.png`) |
| `bg-*` | Immagini usate come sfondo di sezione o modulo |
| `icon-*` | Icone tematiche illustrative (non dell'iconset UI) |
| `input-state-*` | Feedback visivo degli stati form |
| `logo-*` | Loghi partner o prodotti specifici |
| `{ID}{var}-{nome}-{size}-{color}.svg` | Schema iconset — vedere sezione precedente |

---

## Come referenziare le immagini nell'HTML

### Logo — `<img>` semplice

```html
<img id="logo"
     alt="Logo PosteItaliane"
     src="/dist/assets/core/images/loghi/posteitaliane.svg">
```

### Logo — `<img>` con srcset retina

```html
<img alt="Poste Italiane"
     src="/dist/assets/core/images/loghi/logo-poste-italiane-medium.png"
     srcset="/dist/assets/core/images/loghi/logo-poste-italiane-medium@2x.png 2x">
```

### Icone — SVG sprite via `<use>`

Pattern standard per tutte le icone dell'iconset. Doppio attributo `xlink:href` + `href` per compatibilità browser legacy:

```html
<svg aria-hidden="true">
  <use xlink:href="/dist/assets/core/images/iconset/sprite.svg#034a-menu-m"
            href="/dist/assets/core/images/iconset/sprite.svg#034a-menu-m"></use>
</svg>
```

L'ID dopo `#` corrisponde al nome file SVG senza estensione.

### Icone tematiche — `<img>` diretto

Per le icone `icon-pilastri-*` e similari (non fanno parte dello sprite):

```html
<img src="/dist/assets/core/images/generic/icon-pilastri-green.svg"
     style="width: 3rem; height: 3rem;"
     alt="Sostenibilità">
```

### Drilldown menu — `<picture>` per immagini responsive

```html
<picture>
  <source media="(min-width: 992px)" srcset="...lg.webp">
  <source media="(min-width: 768px)" srcset="...md.webp">
  <source media="(max-width: 767px)" srcset="...sm.webp">
  <img src="...fallback.jpg" alt="...">
</picture>
```

---

## Immagini di contenuto nei template demo

Le immagini editoriali (foto, illustrazioni) nei template di esempio usano **URL esterni** (picsum.photos) in formato webp con srcset responsive. Non fanno parte degli asset core del kit:

```html
<!-- Esempio da module-intro-boxed-01.html -->
<picture>
  <source media="(min-width: 992px)" srcset="https://picsum.photos/id/737/912/390.webp" type="image/webp">
  <source media="(min-width: 768px)"  srcset="https://picsum.photos/id/737/720/309.webp" type="image/webp">
  <source media="(max-width: 767px)"  srcset="https://picsum.photos/id/737/575/309.webp" type="image/webp">
  <img src="https://picsum.photos/id/737/575/309.webp" alt="..." class="img-fluid">
</picture>
```

In produzione le URL picsum vanno sostituite con immagini DAM reali. Il pattern `<picture>` + tre breakpoint (lg ≥992, md ≥768, sm ≤767) è quello da replicare.
