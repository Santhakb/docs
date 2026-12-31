# ACDOCA

## Overview
ACDOCA holds Universal Journal line items. A record is identified by client, ledger, company code, fiscal year, document number and ledger line.

## Diagram
```mermaid
erDiagram
 BKPF ||--o{ ACDOCA : "header of"
 ACDOCA {
  string RLDNR PK
  string RBUKRS PK
  string GJAHR PK
  string BELNR PK
  string DOCLN PK
  string RACCT
  decimal HSL
 }
```

## Key fields
| Field | Meaning |
|---|---|
| RLDNR | Ledger |
| RBUKRS | Company code |
| GJAHR | Fiscal year |
| BELNR | Document number |
| DOCLN | Six-character ledger line |
| RACCT | G/L account |

The diagram omits the client field (RCLNT). View data with `SE16N` if authorized, and filter by company code, year and document to avoid large reads.

## Review questions
- Which fields identify a line?
- Why is the ledger part of the key?

---
[Back to index](README.md)
