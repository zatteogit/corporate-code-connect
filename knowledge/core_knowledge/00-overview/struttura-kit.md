---
chapter: "00-overview/struttura-kit"
title: "Struttura del Kit: Layout, Template, Moduli, Componenti"
status: complete
priority: high
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/docs/struttura.shtml"
---

## Sommario

Il kit HTML organizza i contenuti secondo una **gerarchia modulare a 4 livelli**, dall'elemento più grande (Layout) al più granulare (Componente). Comprendere questa gerarchia è fondamentale per sviluppare pagine coerenti e scalabili.

---

## Table of Contents

1. [La gerarchia a 4 livelli](#1-la-gerarchia-a-4-livelli)
2. [Layout — scheletro strutturale](#2-layout--scheletro-strutturale)
3. [Template — modelli di pagina](#3-template--modelli-di-pagina)
4. [Moduli — blocchi di contenuto](#4-moduli--blocchi-di-contenuto)
5. [Componenti — elementi UI granulari](#5-componenti--elementi-ui-granulari)
6. [Implementazione tecnica](#6-implementazione-tecnica)

---

## 1. La gerarchia a 4 livelli

```
Layout
  └── Template          ← modello specifico per tipo di pagina
        └── Moduli      ← blocchi di contenuto autonomi e riutilizzabili
              └── Componenti  ← elementi UI più granulari (button, card, tag…)
```

| Livello | Responsabilità | Granularità |
|---------|---------------|-------------|
| **Layout** | Schema macro: header, footer, colonne contenuti, prefooter | Massima |
| **Template** | Modello per tipo pagina (foglia, sub-home, glossario…) | Alta |
| **Moduli** | Blocchi autonomi riutilizzabili (module-intro, sezione cards…) | Media |
| **Componenti** | Elementi UI atomici (button, card, accordion, tab…) | Minima |

---

## 2. Layout — scheletro strutturale

I **Layout** sono lo scheletro strutturale della pagina: definiscono la disposizione delle **aree principali** e costituiscono la struttura portante che viene popolata da moduli e componenti.

L'implementazione usa **Flexbox e CSS Grid** (superando i limiti di Bootstrap 3).

### Aree principali di ogni layout

| Area | Presenza | Contenuto tipico |
|------|----------|-----------------|
| **Header** | Obbligatoria — tutti i layout | Barra federata, menu hamburger, navigazione principale |
| **Intro** | Opzionale — sotto header | Breadcrumb, titolo (h1), sottotitolo, visual, CTA |
| **Contenuti** | Obbligatoria | Area principale — 1 o 2 colonne (con navigazione o extra) |
| **Prefooter** | Opzionale | Fasce card, caroselli, CTA visuali |
| **Footer** | Obbligatoria — tutti i layout | Informazioni legali, link utili |

### Tipologie di layout

Il kit offre 3 configurazioni di layout, differenziate per numero di colonne e presenza del prefooter:

| Layout | Configurazione | Varianti |
|--------|---------------|----------|
| **1 sezione** | 1 colonna contenuti | Con o senza prefooter |
| **2 sezioni: navigazione + principale** | Spalla sinistra (nav) + area principale | Con o senza prefooter |
| **2 sezioni: principale + extra** | Area principale + colonna extra destra | Con o senza prefooter |

> **Nota:** Il kit usa le classi SSI per includere header/footer — non vanno ricopiati manualmente nelle foglie. Il layout si configura tramite le classi sulla struttura principale della pagina.

---

## 3. Template — modelli di pagina

Un **Template** è un modello predefinito per una specifica tipologia di pagina. Garantisce coerenza visiva e funzionale tra pagine simili e **riduce significativamente il tempo di predisposizione**.

Ogni template può essere configurato con diversi layout per l'area contenuti, mantenendo aderenza al DLS (Design Language System).

### Template ufficiali del kit

| Template | Layout | Utilizzo previsto |
|----------|--------|------------------|
| **Template 01** | 1 colonna | Pagine di primo livello (homepage di sezione), Glossario |
| **Template 02** | 1 colonna | Foglia (pagina di dettaglio), altri tipi di contenuto singolo |
| **Template 03** | 2 colonne | Foglia con menu di navigazione contestuale (spalla sinistra) |

> **Corrispondenza con i file shtml:**
> - Template 01 → pagine come `sub-*.shtml`
> - Template 02 → `foglia-*.shtml` senza menu laterale
> - Template 03 → `foglia-*.shtml` con `.contextual-menu-items` nella spalla

---

## 4. Moduli — blocchi di contenuto

I **Moduli** sono blocchi di contenuto autonomi e riutilizzabili, che compongono le sezioni delle pagine. Sono il livello intermedio tra il template strutturale e i componenti atomici.

Esempi di moduli nel kit:

| Modulo | Classe | Contenuto tipico |
|--------|--------|-----------------|
| `module-intro` | `.section-module.module-intro` | Breadcrumb + H1 + sottotitolo + CTA |
| Sezione card | `.section` con card-set | Fasce di card in carosello o griglia |
| Sezione visual | `.section-visual` | Visual object + overlay |
| Sezione content | `.section` | Corpo testo con `.content` blocks |
| Module intro concept photo | `.module-intro-concept-photo` | Visual hero con foto sfondo e testo |

In Hugo/CMS, i moduli corrispondono ai **partial templates** che vengono inclusi nelle pagine tramite il meccanismo di composizione.

---

## 5. Componenti — elementi UI granulari

I **Componenti** sono gli elementi UI più granulari: la singola card, il bottone, l'accordion, il tab, il form input. Vengono assemblati per costruire i moduli.

Si distribuiscono in:
- Componenti **Bootstrap 5** (con override SCSS del DS)
- Componenti **custom** del kit (es. `pi-collapse`, `box-rack`, `scrollable-button`)
- Componenti **terze parti** (Swiper.js, Apache ECharts, Masonry.js)

---

## 6. Implementazione tecnica

### Inclusioni SSI

La struttura delle pagine si basa su **SSI (Server Side Includes)** per header, footer e include riutilizzabili:

```html
<!--#include virtual="/dist/includes/utilities/head-tag.shtml" -->
<!--#include virtual="/dist/includes/header/header.shtml" -->
<!--#include virtual="/dist/includes/footer/footer.shtml" -->
<!--#include virtual="/dist/includes/utilities/footer-tag.shtml" -->
```

### Sezione e section-wrap

Ogni blocco di contenuto principale è racchiuso in:

```html
<section class="section [variante]">
  <div class="section-wrap">
    <div class="container">
      <!-- contenuto -->
    </div>
  </div>
</section>
```

- `.section` — wrapper semantico principale
- `.section-wrap` — gestisce padding verticale fisso della sezione
- `.container` — larghezza massima + padding orizzontale Bootstrap

### Classi sezione per variante visiva

```html
<section class="section section-visual">    <!-- sezione con visual/foto -->
<section class="section section-module module-intro">  <!-- intro pagina -->
<section class="section bg-primary" data-bs-theme="dark">  <!-- sfondo blu -->
<section class="section bg-neutral">        <!-- sfondo grigio -->
```
