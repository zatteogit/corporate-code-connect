---
chapter: "00-overview/naming-concordance"
title: "Glossario di concordanza naming: Figma · RU · Kit HTML"
status: complete
priority: high
last-updated: "2026-04-03"
purpose: "Mappa i nomi diversi usati per lo stesso concetto tra Figma, documento requisiti (RU) e kit HTML. Elimina ambiguità nella comunicazione tra team design, sviluppo e project management."
---

## Sommario

Le tre sorgenti principali (Figma, RU/Requisiti, Kit HTML) usano nomi **diversi** per lo stesso componente o concetto. Questo glossario normalizza la terminologia e traccia le discrepanze per evitare malintesi nelle comunicazioni tra team.

---

## Table of Contents

1. [Convenzioni di naming per sorgente](#1-convenzioni-di-naming-per-sorgente)
2. [Matrice di concordanza — Componenti](#2-matrice-di-concordanza--componenti)
3. [Matrice di concordanza — Layout e struttura](#3-matrice-di-concordanza--layout-e-struttura)
4. [Matrice di concordanza — Pagine e sezioni](#4-matrice-di-concordanza--pagine-e-sezioni)
5. [Matrice di concordanza — Classi e varianti](#5-matrice-di-concordanza--classi-e-varianti)
6. [Discrepanze critiche](#6-discrepanze-critiche)
7. [Nome canonico raccomandato](#7-nome-canonico-raccomandato)

---

## 1. Convenzioni di naming per sorgente

| Sorgente | Prefisso | Pattern | Esempio |
|----------|---------|---------|---------|
| **Figma** (F) | `mod-` per moduli, `comp-` per componenti, `.atom-` per atomi | kebab-case con prefisso tipo | `mod-visual-accent`, `comp-card-mini` |
| **RU/Requisiti** (R) | Nessuno | Italiano discorsivo, talvolta inglese | "Fascia Cards", "Spalla", "Widget" |
| **Kit HTML** (K) | Nessuno (classi CSS BEM-like) | kebab-case diretto | `.visual-object`, `.card-simple`, `.contextual-object` |
| **Docs Kit** (D) | `ui-` per pagine docs | kebab-case | `ui-cards.shtml`, `ui-visual.shtml` |
| **KB Kipi** (C) | Nessuno | kebab-case nei file | `cards.md`, `content-modules.md` |

---

## 2. Matrice di concordanza — Componenti

### Card

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Docs (D) | Note |
|----------|-----------|--------|-------------|----------|------|
| Card base | `.atom-PST-card` | "Card base" → poi "Card **simple**" (RU v4.1) | `.card-simple` | `ui-cards.shtml` | ⚠️ RU pre-v4.1 diceva "base", ora allineato |
| Card notizie | — | "Card news" | `.card-simple.card-news` | `ui-cards.shtml` | |
| Card comunicati | — | "Card comunicati" | `.card-simple.card-comunicato` | `ui-cards.shtml` | |
| Card eventi | — | "Card eventi" | `.card-simple.card-eventi` | `ui-cards.shtml` | |
| Card reattiva | — | — | `.card-simple.card-reactive` | `ui-cards.shtml` | Nome solo nel kit |
| Card con immagine | — | "Card **Picture**" (RU v4.1 "rivista") | `.card-picture` | `ui-cards.shtml` | |
| Card verticale/profilo | — | "Card Portrait" | `.card-portrait` | `ui-cards.shtml` | Allineato |
| Card icona | — | "Card icona" | `.card-icon` | `ui-cards.shtml` | Allineato |
| Card download | — | — | `.card-simple.card-download` | `ui-cards.shtml` | Solo Kit |
| Card mini | `comp-card-mini` | — | `.card-mini` | — | Solo Figma + Kit |
| Card logo | `comp-card-logo` | — | — | — | Solo Figma |
| Card link | `comp-card-link` | — | — | — | Solo Figma |
| Griglia di card | `mod-cardset-rows` | "**Fascia** Cards" | `.card-set` (in `.section`) | — | ⚠️ "Fascia" è termine RU, Kit usa "card-set" |
| Carousel di card | `mod-cardset-carousel` | "Fascia Cards (carousel)" | `.card-set` + Swiper | `ui-carousel.shtml` | |
| Colonne di card | `mod-cardset-columns` | — | — | — | Solo Figma |
| Sfondo card-set | `.atom-cardset-bg` | — | `data-bs-theme` | — | Figma atom, Kit via CSS |

### Visual

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Visual hero | `mod-visual-accent` | "Banner visual" / "Visual" | `.visual-object.mode-minimal` | ⚠️ Figma=accent, Kit=minimal, RU=banner |
| Visual accent (con badge) | `mod-visual-accent` | — | `.section-visual` + `.visual-object` | Figma mergia accent=minimal |
| Visual multi-colonna | `mod-visual-minimal` `type=double/triple` | — | `.visual-object.mode-multi` | ⚠️ Figma `minimal` ≠ Kit `multi` |
| Elemento visual colonna | `.atom-visual-multiple-element` | — | colonna interna `mode-multi` | |
| Elemento visual accent | `.atom-visual-accent-element` | — | `.visual-wrap` + `.visual-body` | |
| Bollino/badge visual | `.atom-badge` | "Bollino" | `.rounded-circle` inline-flex | ⚠️ 3 nomi diversi |

### Navigazione

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Header principale | `comp-header-main` | "Header" | `header.shtml` (SSI) | |
| Barra federata | `comp-header-barra-federata` | "Barra istituzionale" | `.section-fedbar` | ⚠️ "federata" vs "istituzionale" |
| Menu hamburger | — | "Menu" | `menu.shtml` / `.section-drilldown-menu` | |
| Menu contestuale verticale | `mod-nav-v` | "**Spalla**" / "menu laterale" | `.contextual-menu-items` | ⚠️ 3 nomi diversi |
| Paginazione | `comp-navigazione-pager` | "Pagination" | `.pagination` (BS5) | |
| Navigazione rail | `comp-navigazione-rail` | — | — | Solo Figma |
| Breadcrumb | — | "Breadcrumb" | `.breadcrumb` | Allineato |

### Form

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Campo input | `comp-input-field` | "Input" / "Form" | `.form-control` (BS5) | |
| Campo ricerca | `comp-input-search` | "Ricerca" | `.form-control` + icona search | |
| Tendina | `comp-select` | "Select" / "Dropdown" | `.form-select` (BS5) | |
| Checkbox/radio | `component-selection` | "Checkbox" | `.form-check` / `.btn-check` | ⚠️ Figma = "selection" |
| Textarea | `comp-text-area` | "Area testo" | `textarea.form-control` | |
| Toggle list | — | — | `.list-toggle` | Solo Kit v1.2 |

### Bottoni

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Bottone standard | `standard-button` | "CTA" / "Bottone" | `.btn` + varianti | ⚠️ RU dice "CTA" per tutti i bottoni |
| Bottone pill | `pill-button` | — | `.btn.btn-pill` o `.pill` | |
| Bottone primario | — | "CTA principale" | `.btn-primary` | |
| Bottone accento | — | "CTA accento" | `.btn-primary-accent` | |
| Bottone secondario | — | "CTA secondaria" | `.btn-secondary` | |

### Moduli composti

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Accordion | `mod-accordion` | "Accordion" | `.accordion` (BS5) | Allineato |
| Tabella | `mod-tabella` | "Tabella" / "Tabelle" | `.table` (BS5) | |
| Masonry gallery | `mod-masonry-gallery` | "Gallery" / "Masonry" | `.masonry` | |
| Timeline | — | "Timeline" | `.timeline` | Solo Kit + RU (no Figma module) |
| Tab | — | "Tab" | `.nav-tabs` (BS5) | |
| Infografica/ECharts | `mod-infografica` | "ECharts" / "Infografica" / "Grafici" | Apache ECharts (vendor) | ⚠️ 3 nomi |
| Passi verticali | `mod-v-steps` | "Passi" (deprecato RU v4.1) | `.v-steps` | ⚠️ Deprecato in RU |

---

## 3. Matrice di concordanza — Layout e struttura

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Intro pagina | `mod-intro-boxed` / `mod-intro-background` | "Intro" / "Hero" | `.module-intro` / `.module-intro-concept-photo` | ⚠️ Figma "boxed/background", Kit "module-intro" |
| Fascia contenuto | — | "**Fascia**" | `<section class="section">` | ⚠️ "fascia" è italiano RU, Kit= `section` |
| Sezione visual | — | "Fascia visual" | `.section-visual` | |
| Prefooter | — | "Prefooter" | `.sez-prefooter` / sezione pre-footer | |
| Colonna laterale | `sez-nav` | "**Spalla**" | `aside` con `.contextual-*` | ⚠️ "spalla" è termine editoriale |
| Colonna extra | `sez-extra` | "Extra" | colonna destra | |
| Footer principale | `comp-footer-main` | "Footer" | `footer.shtml` (SSI) | |
| Footer bottom | `comp-footer-bottom` | "Footer legale" | parte inferiore footer | |
| Widget correlati | `mod-widget-utility` / `mod-widget-foto` | "**Widget**" | `.contextual-object` | ⚠️ Figma/RU "widget", Kit "contextual" |
| Intestazione fascia | `comp-intestazione-fascia` | "Titolo sezione" | `.content-heading` | ⚠️ 3 nomi diversi |
| Lancio/hero | `mod-lancio` | "Lancio" | `.module-display` / concept-photo | ⚠️ Naming molto diverso |

---

## 4. Matrice di concordanza — Pagine e sezioni

| Concetto | Figma (F) | RU (R) | Kit HTML (K) | Note |
|----------|-----------|--------|-------------|------|
| Homepage | Pagina di esempio | "Homepage" | `index.shtml` | |
| Sotto-home | Pagina di esempio | "**Sub-home**" | `sub-*.shtml` | |
| Pagina dettaglio | Pagina di esempio | "**Foglia**" | `foglia-*.shtml` | |
| Elenco comunicati | Pagina di esempio | "Comunicati Stampa" | `comunicati.shtml` | |
| Foglia comunicati | — | "Dettaglio comunicato" | `foglia-comunicati.shtml` | |
| Cartina | — | "**Cartina** geografica" / "Mappa" | Widget mappa | ⚠️ "cartina" vs "mappa" |
| Whistleblowing | — | "Whistleblowing" | Pattern specifico | Allineato |

---

## 5. Matrice di concordanza — Classi e varianti

| Concetto | Figma (property) | Kit (classe) | Delta |
|----------|-----------------|-------------|-------|
| Card portrait grande | `size=large` | `default` | ⚠️ inversione naming |
| Card icon descrizione (vecchio) | `.card-text` / `.caption` | `.fst-italic` (v1.2) | ⚠️ Figma non aggiornato |
| Card titolo | _(tipografia Figma)_ | `.h4` (v1.2) | ⚠️ Aggiunto nel Kit |
| Contextual menu font | `fs-8` | `fs-11` (v1.2) | ⚠️ Figma non aggiornato |
| Contextual menu title | `h3` | `h4` (v1.2) | ⚠️ Figma non aggiornato |
| Accordion body content | _(senza wrapper)_ | `.content` obbligatorio (v1.2.1) | ⚠️ Figma manca annotation |
| Card simple reactive btn | `.btn-sm` | Rimossa `.btn-sm` (v1.2.1) | ⚠️ Figma non aggiornato |
| Form toggle | `list-unstyled` | `.list-toggle` (v1.2) | ⚠️ Figma non aggiornato |
| Form warning | ✅ variante presente | ❌ SCSS assente | ⚠️ Kit non implementa |
| Form read-only | ✅ variante presente | ❌ SCSS esplicito assente | ⚠️ Kit non implementa |

---

## 6. Discrepanze critiche

### Alta priorità (causano confusione o errori)

| # | Termine ambiguo | Chi lo usa | Cosa intende | Nome canonico suggerito |
|---|----------------|------------|-------------|------------------------|
| 1 | **"Fascia"** | RU/PM | Una sezione orizzontale della pagina (`<section>`) | → **Sezione** |
| 2 | **"Widget"** | RU/PM | Blocco nella colonna laterale (share, foto, utility) | → **Contextual object** |
| 3 | **"Spalla"** | RU/PM | Colonna laterale di navigazione | → **Sidebar / Contextual nav** |
| 4 | **"CTA"** | RU/PM | Qualsiasi bottone o link d'azione | → **Button** (con variante) |
| 5 | **"Banner"** | RU/PM | Visual hero in cima alla pagina | → **Visual object** |
| 6 | **"Bollino"** | RU/PM | Badge circolare con icona/testo nel visual | → **Badge** (`.atom-badge`) |
| 7 | **"Lancio"** | Figma | Modulo hero/display con concept photo | → **Module display** |
| 8 | **"Titolo sezione"** | RU/PM | Intestazione fascia con separator | → **Content-heading** |

### Media priorità (naming disallineato tra Kit e Figma)

| # | Kit | Figma | Azione |
|---|-----|-------|--------|
| 1 | `mode-minimal` (1 visual full-width) | `mod-visual-accent` | Normalizzare: "visual-accent" = con badge, "visual-minimal" = senza |
| 2 | `mode-multi` (2-3 colonne) | `mod-visual-minimal` `type=double/triple` | ⚠️ **Inversione**: Kit `multi` = Figma `minimal` con type |
| 3 | `.module-intro` | `mod-intro-boxed` / `mod-intro-background` | Figma distingue 2 varianti, Kit le unifica |
| 4 | `.contextual-object` | `mod-widget-*` | Figma usa "widget", Kit usa "contextual" |
| 5 | `.content-heading` | `comp-intestazione-fascia` | "Intestazione fascia" (Figma/italiano) vs "content-heading" (Kit/inglese) |

---

## 7. Nome canonico raccomandato

Per la comunicazione tra team, questa tabella definisce il **nome unico** da utilizzare ovunque (Jira, Slack, review, documentazione):

| Nome canonico | Alternativa accettabile | ❌ Da evitare |
|--------------|------------------------|--------------|
| **Section** | Sezione | ~~Fascia~~ |
| **Card simple** | Card base | ~~Card notizia~~ (→ card-simple.card-news) |
| **Card picture** | — | ~~Card immagine~~ |
| **Card portrait** | — | ~~Card verticale~~ |
| **Visual object** | Visual | ~~Banner~~, ~~Lancio~~ |
| **Visual accent** | Visual con badge | ~~Banner principale~~ |
| **Visual multi** | Visual a colonne | ~~Visual minimal~~ (crea confusione con Figma) |
| **Badge** | Bollino | ~~Award~~, ~~Bollone~~ |
| **Module intro** | Intro, Hero | ~~Concept photo~~ (è una variante) |
| **Contextual object** | Widget sidebar | ~~Widget~~ (ambiguo) |
| **Contextual nav** | Menu laterale, Sidebar | ~~Spalla~~ |
| **Content-heading** | Intestazione fascia | ~~Titolo sezione~~ |
| **Button** | CTA (solo nel contesto marketing) | — |
| **Card-set** | Griglia card | ~~Fascia card~~ |
| **Tabs** | Tab | ~~Tab verticali~~ (deprecato RU v4.1) |
| **V-steps** | Passi | ~~Steps verticali~~ (deprecato RU v4.1) |
| **Masonry gallery** | Gallery | ~~Mosaico~~ |
| **Breadcrumb** | — | ~~Briciole~~ |
| **Form select** | Dropdown | ~~Tendina~~ |
| **Drilldown menu** | Menu hamburger | ~~Megamenu~~ |
