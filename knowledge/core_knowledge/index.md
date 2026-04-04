# Core Knowledge — Poste Italiane Corporate DS

> **Progetto:** Design System & Component Library per posteitaliane.it
> **Gestito da:** Kipi — Core-Knowledge Keeper
> **Ultimo aggiornamento:** 2026-04-04 — rafforzata documentazione Bootstrap 5

---

> [!IMPORTANT]
> **L'intero kit HTML è costruito su Bootstrap 5.** Ogni componente del DS — grid, tipografia, form, modal, accordion, tabs, card, utilities — è un **override o estensione di Bootstrap 5**, non un sistema custom. Le classi Bootstrap (`.container`, `.row`, `.col-*`, `.btn`, `.form-control`, `.modal`, `.accordion`, `.nav-tabs`, `.table`, ecc.) sono la base; il DS aggiunge stili custom tramite `_variables.scss` (override pre-import) e `_base-element.scss` (estensioni post-import). Se una classe BS5 esiste, il kit la usa — non la reinventa.

---

## Copertura

| # | Capitolo | Status | Ultimo aggiornamento |
|---|----------|--------|----------------------|
| 00 | [Overview](00-overview/project-overview.md) | ✅ complete | 2026-04-03 (merge RU+mail) |
| 00b | [Live Site Audit — staging](00-overview/live-site-audit.md) | ✅ complete | 2026-04-03 |
| 00c | [As-Is Audit — produzione WCS](00-overview/asis-audit.md) | ✅ complete | 2026-04-03 (nuova) |
| 00d | [Struttura Kit: Layout→Template→Moduli→Componenti](00-overview/struttura-kit.md) | ✅ complete | 2026-04-03 (nuova — da kit docs) |
| 00e | [Matrice Confronto Multi-Sorgente](00-overview/source-comparison.md) | ✅ complete | 2026-04-03 (nuova) |
| 00f | [Glossario Concordanza Naming](00-overview/naming-concordance.md) | ✅ complete | 2026-04-03 (nuova) |
| 01a | [Design Tokens](01-foundations/design-tokens.md) | ✅ complete | 2026-04-03 |
| 01b | [Typography](01-foundations/typography.md) | ✅ complete | 2026-04-03 |
| 01c | [Color System](01-foundations/color-system.md) | ✅ complete | 2026-04-03 |
| 01d | [Grid, Containers & Breakpoints](01-foundations/grid-and-layout.md) | ✅ complete | 2026-04-04 |
| 01e | [Spacing & Utilities](01-foundations/spacing-and-utilities.md) | ✅ complete | 2026-04-04 |
| 01f | [Border Radius](01-foundations/border-radius.md) | ✅ complete | 2026-04-03 |
| 01g | [Icons](01-foundations/icons.md) | ✅ complete | 2026-04-03 |
| 02a | [Header](02-layout/header.md) | ✅ complete | 2026-04-03 |
| 02b | [Footer](02-layout/footer.md) | ✅ complete | 2026-04-03 |
| 02c | [Navigation](02-layout/navigation.md) | ✅ complete | 2026-04-03 |
| 03a | [Cards](03-components/cards.md) | ✅ complete | 2026-04-03 |
| 03b | [Carousels](03-components/carousels.md) | ✅ complete | 2026-04-03 |
| 03c | [Content Modules](03-components/content-modules.md) | ✅ complete | 2026-04-03 |
| 03d | [Utility Components](03-components/utilities-components.md) | ✅ complete | 2026-04-03 |
| 03e | [Tables](03-components/tables.md) | ✅ complete | 2026-04-03 |
| 03f | [Buttons](03-components/buttons.md) | ✅ complete | 2026-04-03 |
| 03g | [Form Components](03-components/form-components.md) | ✅ complete | 2026-04-03 (nuovo) |
| 03h | [Intestazione Fascia](03-components/intestazione-fascia.md) | ✅ complete | 2026-04-03 |
| 03i | [Modale](03-components/modale.md) | ✅ complete | 2026-04-03 (nuovo) |
| 03j | [Timeline](03-components/timeline.md) | ✅ complete | 2026-04-03 (nuovo — da kit docs) |
| 03k | [Tabs](03-components/tabs.md) | ✅ complete | 2026-04-03 (nuovo — da kit docs) |
| 03l | [Accordion](03-components/accordion.md) | ✅ complete | 2026-04-03 (nuovo — da kit docs) |
| 04a | [Page Types](04-pages/page-types.md) | ✅ complete | 2026-04-03 |
| 04b | [Templates](04-pages/templates.md) | ✅ complete | 2026-04-03 |
| 05a | [SCSS Architecture](05-assets/scss-architecture.md) | ✅ complete | 2026-04-03 |
| 05b | [JavaScript](05-assets/javascript.md) | ✅ complete | 2026-04-03 (merge ECharts+postMsg) |
| 05c | [Fonts](05-assets/fonts.md) | ✅ complete | 2026-04-03 |
| 05d | [Images](05-assets/images.md) | ✅ complete | 2026-04-03 |
| 06a | [Build Pipeline](06-build-dist/build-pipeline.md) | ✅ complete | 2026-04-03 |
| 06b | [Dist Structure](06-build-dist/dist-structure.md) | ✅ complete | 2026-04-03 |
| 07a | [Docs Overview](07-docs-site/docs-overview.md) | ✅ complete | 2026-04-03 |
| 07b | [Viewer](07-docs-site/viewer.md) | ✅ complete | 2026-04-03 |

---

## Come usare questo knowledge base

1. Ogni file `.md` è un capitolo autonomo con frontmatter, sommario e sotto-capitoli dettagliati.
2. Per aggiornare un capitolo dopo una modifica al codice, esegui: `kipi update`
3. Per verificare la copertura: `kipi status`
4. Per aggiungere nuova conoscenza da file esterni: `kipi process`

---

_Generato da Kipi — per modifiche usa sempre i workflow definiti in `_bmad/kipi/agent.md`_
