# Ledger Information

## Overview
Each ACDOCA line belongs to a ledger, identified by RLDNR. Ledgers support different accounting principles.

## Diagram
```mermaid
flowchart TD
 T["Business transaction"] --> L["0L leading ledger"]
 T --> N["Non-leading ledger"]
 E["Adjustment only"] --> X["Extension ledger<br/>adds on top of a base ledger"]
```

## Ledger types
| Type | Purpose |
|---|---|
| Leading | Main accounting view |
| Non-leading | Parallel principle |
| Extension | Stores only additional entries over a base ledger |

Always filter by ledger in a query. Adding ledgers together overstates amounts.

## Review questions
- What happens if you do not filter by ledger?
- What does an extension ledger store?

---
[Back to index](README.md)
