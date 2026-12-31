# Universal Journal Integration

## Overview
Every ledger's lines are stored in ACDOCA and identified by field RLDNR.

## Diagram
```mermaid
flowchart TD
 T["Posting"] --> A["ACDOCA"]
 A --> L["RLDNR = 0L"]
 A --> N["RLDNR = 2L"]
 A --> E["RLDNR = extension, extra lines only"]
```

## Key fields
| Field | Meaning |
|---|---|
| RLDNR | Ledger |
| RBUKRS | Company code |
| RYEAR | Ledger fiscal year |
| POPER | Posting period |
| HSL | Company code currency amount |

Always filter by ledger.

## Review questions
- Which field identifies the ledger?
- Why might the fiscal year differ between ledgers?

---
[Back to index](README.md)
