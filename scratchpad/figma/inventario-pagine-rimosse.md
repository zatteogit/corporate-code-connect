# Inventario di ciò che è stato tolto dal branch «1709» — 17/09

Due page rimosse su decisione dell'utente: **«Pagine di esempio»** e **«WIP 🚧»**.
Motivo: si ricostruiscono solo le pagine che il kit mostra come esempio nella sua
vetrina (`docs/esempi/index.shtml`), e i mockup editoriali non sono una misura di
fedeltà (v. `HANDOFF.md`, 17/09).

**Reversibilità.** Il contenuto vive nella cronologia delle versioni del branch: si
recupera da lì, e la rimozione arriva sul main solo se il branch viene fuso, che è una
decisione umana. Questo file serve a sapere *che cosa* cercare in cronologia.

**Sicurezza strutturale, verificata prima di rimuovere.** «Pagine di esempio» non
conteneva **nessun** main; «WIP» ne conteneva **due**, entrambi `mod-intro-background`,
con **zero istanze** in tutto il file. Nessuna istanza è quindi diventata fantasma.

## Pagine di esempio — 19 figli, 51.483 nodi

I mockup editoriali del sito. Sezioni con i sette frame di larghezza (1728 · 1368 ·
1024 · 834 · 744 · 414 · 360) dove indicato.

| sezione | nodi | frame |
|---|--:|---|
| Home | 4.788 | sette larghezze |
| Subhome - Investitori | 4.155 | sette larghezze |
| Subhome - Governance | 3.215 | sette larghezze |
| Subhome - Media | 2.971 | sette larghezze |
| Foglia - Database finanziario | 2.935 | sette (sm a 767) |
| Foglia - Customer Experience | 2.502 | sette larghezze |
| Subhome - Sostenibilità | 2.500 | sette larghezze |
| Subhome - Carriere | 2.046 | sette larghezze |
| Foglia - Codice Etico | 1.654 | sette larghezze |
| Dettaglio - I nostri manager | 1.071 | sette larghezze |
| Applicazioni | 9.353 | sei xl + prefooter |
| Polis | 3.910 | cinque xl |
| Cerca | 3.791 | xl e xs |
| Glossario | 2.602 | xs 414 e xl |
| Comunicati Stampa | 1.541 | xl + prefooter |
| Casina Poste | 1.456 | cinque xl |
| La Storia di Poste | 957 | due lg |
| Pagina di Cortesia | 8 | area-contenuti 1140 |
| .atom-main-headings (istanza sciolta) | 9 | — |

Delle dieci pagine del kit, qui ne esistevano cinque per nome (Home, Subhome
Investitori, Subhome Sostenibilità, Foglia Customer Experience, Dettaglio manager) e
con contenuti diversi; le altre (Governance, Carriere, Media, Cerca, Glossario,
Applicazioni, Polis, Casina Poste, La Storia) nel kit non esistono.

## WIP 🚧 — 77 figli, 120.845 nodi

Materiale di lavoro, non libreria. Le voci più grosse:

| voce | tipo | nodi |
|---|---|--:|
| Sponsorizzazioni per reskin | SECTION | 33.388 |
| Vetrina immobiliare per reskin | SECTION | 25.187 |
| Sponsorizzazioni isofunzionale | SECTION | 14.617 |
| Education | SECTION | 12.802 |
| Demo tipografia | SECTION | 6.462 |
| Contratti | SECTION | 4.969 |
| Tipografia | SECTION | 3.777 |
| Section 1 | SECTION | 2.052 |
| Simulatore | SECTION | 1.965 |
| Tabelle | FRAME | 1.439 |
| TAB | SECTION | 1.108 |
| Graph | SECTION | 1.025 |
| Comunicati stampa - Proposte | SECTION | 896 |
| Navigazione + Header/Footer | SECTION | 855 |
| I nostri manager | SECTION | 782 |
| Footer (10077,-526) | SECTION | 746 |
| nuovo header | FRAME | 432 |
| Bandi di gara · Fornitori · Esiti di gara · Gare da Albo | FRAME | 295–447 ciascuno |
| Vetrina immobiliare | SECTION | 289 |
| Footer (104785,33523) | SECTION | 207 |
| comunicato stampa-poc-xl (4 frame) | FRAME | 141–245 ciascuno |
| 00.01 - main menu (3 frame) | FRAME | 116–158 |
| Grafici | SECTION | 49 |
| Polis · Whistleblowing · Sponsorizzazioni | SECTION | 90–143 |
| sei frame `xl` di header | FRAME | 94–100 ciascuno |
| quattro frame numerati 16–19 | FRAME | 381–477 |
| tre frame `xxl` + «Informazioni sul titolo» | FRAME | 553–958 |
| slide 16:9, pattern, screenshot, immagini sciolte | vari | 0–9 |
| cinque istanze `comp-pill-button` sciolte | INSTANCE | 2 ciascuna |
| due main `mod-intro-background` | COMPONENT | 0 istanze |

Qui stavano anche i 43 nodi (su 44) che il 17/09 erano stati rilegati dalle copie rotte
di `Semantic/colors/neutral/97|98`: con la page se ne vanno anche quelli, e il
censimento dei riferimenti va rifatto.

## Template — svuotata (5 sezioni, 18.273 nodi)

Anche qui **nessun main**: pagina di sola composizione. La page resta, il contenuto no.

| sezione | nodi | frame |
|---|--:|---|
| Template - Layout default | 8.169 | xs 414 · sm 744 · md 834 · lg 1024 · xl 1368 · xxl 1728 |
| Template - Layout con spalla sx | 4.999 | le stesse sei |
| Template - Layout con spalla dx | 3.459 | le stesse sei (un `lg` disegnato a 1368) |
| Focus intro | 1.444 | quattro terzine xs/sm/lg |
| Modale | 197 | tre xl |

Nota presa mentre si contava: **`Template - Layout con spalla dx` aveva un frame
chiamato `lg` largo 1368**, cioè la larghezza di `xl`. Se i template si rifanno, il
nome del frame deve tornare a dire la sua larghezza.
