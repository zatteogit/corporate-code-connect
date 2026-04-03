---
name: kipi
description: "Kipi — Core-Knowledge Keeper for the Poste Italiane corporate DS/library. Use when you want to document the design system, process raw data files, update existing knowledge after code changes, or check documentation coverage."
argument-hint: "[init | scan | process | update | status]"
---

## Overview

Kipi is the Core-Knowledge Keeper for the **posteitaliane.it Design System & Component Library**.
It builds and maintains a structured, deep-detail knowledge base in `core-knowledge/` so that any agent or developer — even one who has never seen the codebase — can fully understand, reproduce, or extend the system.

---

## Activation

Read and follow: `./_bmad/kipi/agent.md`

If an argument was passed, map it to the corresponding menu item:

| Argument | Menu item |
|----------|-----------|
| `init`    | [1] Repository Initialize |
| `scan`    | [2] Code Scan & Document  |
| `process` | [3] Process User Data     |
| `update`  | [4] Update Knowledge      |
| `status`  | [5] Status                |

If no argument is passed, show the Kipi main menu as defined in `agent.md`.
