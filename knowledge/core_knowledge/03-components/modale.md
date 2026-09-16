---
chapter: "03-components/modale"
title: "Modale"
status: complete
priority: medium
last-updated: "2026-04-03"
source-files:
  - "posteit-digital-corporate/dist/assets/core/scss/dls/_base-element.scss (L2016–2040)"
figma-source: "UI-Library---Corporate — Page: Componenti ⚙️ (non identificato come frame dedicato)"
note: "Il componente Modale è presente in Figma e parzialmente nello SCSS. NON esiste un file HTML template dedicato nel kit — il markup va costruito secondo il pattern Bootstrap 5 con gli override del DS."
---

## Sommario

La **modale** del DS Corporate è basata su Bootstrap 5 Modal con override SCSS minimi per adattarne il look al design system. Il kit non include un file `.html` template dedicato alla modale — il markup deve essere scritto direttamente nelle pagine secondo il pattern Bootstrap 5. Gli override riguardano: padding header/body/footer, rimozione dei bordi header/footer, posizionamento del pulsante di chiusura, allineamento footer.

---

## Table of Contents

1. [Pattern markup Bootstrap 5 con override DS](#1-pattern-markup-bootstrap-5-con-override-ds)
2. [Override SCSS](#2-override-scss)
3. [Pulsante trigger](#3-pulsante-trigger)
4. [Varianti dimensione](#4-varianti-dimensione)
5. [Modale video (uso osservato nel sito)](#5-modale-video-uso-osservato-nel-sito)
6. [Figma — status](#6-figma--status)
7. [Delta Kit ↔ Figma](#7-delta-kit--figma)

---

## 1. Pattern markup Bootstrap 5 con override DS

```html
<!-- Trigger -->
<button type="button"
        class="btn btn-icon btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#modal-esempio">
  Apri modale
  <span class="icon"><svg>…</svg></span>
</button>

<!-- Modale -->
<div class="modal fade" id="modal-esempio"
     tabindex="-1"
     aria-labelledby="modal-esempio-titolo"
     aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">

      <div class="modal-header">
        <h5 class="modal-title heading" id="modal-esempio-titolo">
          Titolo della modale
        </h5>
        <button type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Chiudi">
        </button>
      </div>

      <div class="modal-body">
        <p>Contenuto della modale.</p>
      </div>

      <div class="modal-footer">
        <button type="button"
                class="btn btn-icon btn-secondary btn-sm"
                data-bs-dismiss="modal">
          Annulla
        </button>
        <button type="button"
                class="btn btn-icon btn-primary btn-sm">
          Conferma
          <span class="icon"><svg>…</svg></span>
        </button>
      </div>

    </div>
  </div>
</div>
```

---

## 2. Override SCSS

**File:** `_base-element.scss` L2016–2040

```scss
.modal {

  // HEADER
  & .modal-header {
    padding: 3rem 1.5rem 0.75rem 1.5rem;  // 48px top, 24px laterali, 12px bottom
    border: none;                           // rimozione bordo inferiore Bootstrap

    & .btn-close {
      position: absolute;
      top:   1.5rem;   // 24px dal top del modal-content
      right: 1.5rem;   // 24px dal bordo destro
      font-size: 0.75rem;  // 12px
      opacity: 1;           // sempre visibile (Bootstrap default = 0.5)
    }
  }

  // BODY
  & .modal-body {
    padding: 0.75rem 1.5rem 1.5rem 1.5rem;  // 12px top, 24px laterali e bottom
  }

  // FOOTER
  & .modal-footer {
    padding-bottom:   2rem;        // 32px
    border: none;                   // rimozione bordo superiore Bootstrap
    justify-content:  flex-start;  // bottoni allineati a sinistra (vs center Bootstrap)
  }
}
```

### Differenze chiave dal Bootstrap 5 default

| Proprietà | Bootstrap 5 default | Override DS |
|-----------|--------------------|-----------:|
| `modal-header padding` | `1rem` uniforme | `3rem top, 1.5rem laterali, 0.75rem bottom` |
| `modal-header border-bottom` | `1px solid $border-color` | **nessuno** |
| `btn-close` position | `static` nel flex | `absolute top:1.5rem right:1.5rem` |
| `btn-close` opacity | `0.5` | **`1`** |
| `modal-body padding` | `1rem` | `0.75rem top, 1.5rem altri lati` |
| `modal-footer border-top` | `1px solid $border-color` | **nessuno** |
| `modal-footer justify-content` | `flex-end` (destra) | **`flex-start`** (sinistra) |
| `modal-footer padding-bottom` | `0.75rem` | **`2rem`** |

---

## 3. Pulsante trigger

Il trigger usa il sistema di bottoni standard del DS:

```html
<!-- Trigger standard -->
<button type="button"
        class="btn btn-icon btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#modal-id">
  Apri
  <span class="icon"><svg>…</svg></span>
</button>

<!-- Trigger come link -->
<a href="#" role="button"
   class="btn btn-icon btn-link"
   data-bs-toggle="modal"
   data-bs-target="#modal-id">
  Visualizza dettaglio
  <span class="icon"><svg>…</svg></span>
</a>
```

L'attributo `data-bs-target` deve corrispondere all'`id` dell'elemento `.modal`.

---

## 4. Varianti dimensione

Il DS non definisce varianti custom di dimensione — si usano le classi Bootstrap standard:

| Classe | Larghezza massima |
|--------|------------------|
| _(default)_ | 500px |
| `.modal-sm` | 300px |
| `.modal-lg` | 800px |
| `.modal-xl` | 1140px |
| `.modal-fullscreen` | 100% |

Posizionamento: `.modal-dialog-centered` per centrare verticalmente (raccomandato nel DS).

---

## 5. Modale video (uso osservato nel sito)

Nel sito (audit `live-site-audit.md`) è stato osservato l'uso di una **modale video** nella homepage. Il pattern tipico Bootstrap 5 per video in modale:

```html
<!-- Trigger -->
<button type="button"
        class="btn btn-cta btn-primary-accent"
        data-bs-toggle="modal"
        data-bs-target="#modal-video">
  <span class="icon">
    <svg><use href="sprite.svg#play-icon"></use></svg>
  </span>
</button>

<!-- Modale video -->
<div class="modal fade" id="modal-video"
     tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <button class="btn-close" data-bs-dismiss="modal" aria-label="Chiudi"></button>
      </div>
      <div class="modal-body p-0">
        <div class="ratio ratio-16x9">
          <iframe src="https://www.youtube.com/embed/VIDEO_ID"
                  allowfullscreen></iframe>
        </div>
      </div>
    </div>
  </div>
</div>
```

**Nota:** l'iframe video deve essere svuotato all'atto della chiusura della modale via JS (`iframe.src = ''`) per fermare il video.

---

## 6. Figma — status

La modale è presente in Figma nel file `UI-Library---Corporate` ma **non è stata identificata come frame autonomo** nella pagina `Componenti ⚙️` durante l'audit API del 03/04/2026. È possibile che:

1. Si trovi nella pagina **WIP 🚧** (non ancora promossa a componente stabile)
2. O nella pagina **Moduli** come pattern piuttosto che componente atomico

> ⚠️ **Action required:** verificare con `figma inspect` o accesso diretto al file Figma per localizzare il frame modale e recuperarne i node IDs.

---

| # | Area | Kit SCSS | Figma | Azione |
|---|------|---------|-------|--------|
| 1 | Override padding header | ✅ `3rem top, 1.5rem laterali` | Da verificare | Verificare corrispondenza esatta |
| 2 | Footer allineamento a sinistra | ✅ `justify-content: flex-start` | Da verificare | Verifica con frame Figma |
| 3 | `btn-close` posizione assoluta | ✅ `absolute top/right: 1.5rem` | Da verificare | Verifica |
| 4 | Modale video | ❌ Nessun template HTML nel kit | ✅ Osservato in produzione | Aggiungere pattern HTML nella documentazione (già fatto sopra) |
| 5 | File HTML template | ❌ Non esiste `modale.html` nel kit | — | Valutare se creare un include SSI dedicato |

---

## 8. Markup ufficiale da kit docs _(aggiornato 2026-04-03)_

Il kit docs (`ui-modal.shtml`) fornisce 2 esempi ufficiali di modale.

### Modale con contenuto testuale (pattern kit)

```html
<!-- Trigger -->
<button type="button" class="btn btn-primary"
        data-bs-toggle="modal" data-bs-target="#exampleModal">
  Modale con contenuto
</button>

<!-- Modale modal-xl con content-heading in header -->
<div class="modal fade" id="exampleModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-xl">
    <div class="modal-content">
      <div class="row">
        <div class="col-12 col-lg-10 offset-lg-1">

          <div class="modal-header">
            <!-- content-heading con separator come header della modale -->
            <div class="content-heading separator w-100">
              <span class="caption">Lorem ipsum</span>
              <h2 class="heading fw-medium">Principi ispiratori</h2>
            </div>
            <button type="button" class="btn-close"
                    data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div class="modal-body">
            <!-- lead -->
            <div class="content lead">
              <p>Testo introduttivo lead.</p>
            </div>
            <!-- corpo normale -->
            <div class="content">
              <h3>Lorem ipsum</h3>
              <p>Testo corpo.</p>
            </div>
            <!-- testo secondario fs-base -->
            <div class="content fs-base">
              <p>Testo secondario piccolo.</p>
              <ul>
                <li>Voce lista</li>
              </ul>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-sm btn-primary">Cta Label</button>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>
```

**Pattern osservato:**
- Il layout del contenuto interno usa colonna `col-lg-10 offset-lg-1` — rientro 10/12 centrato su desktop
- L'`h2` in header è il titolo della modale (non `<h5 class="modal-title">`) — pattern DS corporate
- `content-heading separator` inserito nel modal-header al posto del titolo Bootstrap standard

### Modale con immagine/gallery

```html
<div class="modal fade" id="exampleModal2" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-xl">
    <div class="modal-content">
      <div class="row">
        <div class="col-12">
          <div class="modal-header">
            <div class="content-heading text-center w-100">
              <h2 class="heading fw-medium">Titolo gallery</h2>
            </div>
            <button type="button" class="btn-close"
                    data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="content">
              <img class="img-fluid rounded-3" src="..." alt="...">
            </div>
            <div class="content text-center fs-base">
              <p>Didascalia immagine.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Varianti comportamentali BS5 supportate

| Classe / Attributo | Effetto | Uso tipico |
|--------------------|---------|------------|
| `.modal-dialog-centered` | Centrata verticalmente | Standard DS corporate |
| `.modal-dialog-scrollable` | Scroll del contenuto interno | Modali con testo lungo |
| `.modal-sm` / `.modal-lg` / `.modal-xl` | Larghezza | sm=300px, lg=800px, xl=1140px |
| `.fade` | Transizione dissolvenza | Sempre presente nel DS |
| `data-bs-backdrop="static"` | Disabilita chiusura su click esterno / ESC | Conferme obbligatorie |
| `.modal-fullscreen` | Fullscreen 100% | Gallery, mappe, video |
| `.modal-fullscreen-md-down` | Fullscreen solo sotto md | — |

---

## 9. Release history _(da kit docs)_

| Data | Versione | Nota |
|------|----------|------|
| 16/06/2025 | 1.0 | Rilascio iniziale |

---

## 10. Regole Specifiche di Progetto (Education)

_(Aggiornamento 02/04/2026)_

Nelle modali delle sezioni Education destinate a contenere videopillole o podcast:
- È previsto l'inserimento di una **CTA esplicita al Glossario** in tutte le modali di **Educazione Digitale** ed **Educazione Finanziaria**.
- Le modali per le altre sezioni (Sostenibilità, Connecting Business) al momento **non presentano** il glossario, che non verrà implementato a breve.
