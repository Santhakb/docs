# Data Model

## Overview
Fields in ACDOCA can be grouped by purpose, which makes the wide table easier to understand.

## Diagram
```mermaid
mindmap
 root((ACDOCA))
  Keys
   RLDNR
   BELNR
  Accounts
   RACCT
  Amounts
   HSL
   KSL
  Assignments
   RCNTR
   PRCTR
   SEGMENT
  Partners
   KUNNR
   LIFNR
```

## More fields
| Field | Meaning |
|---|---|
| DRCRK | Debit or credit indicator |
| POPER | Posting period |
| BUDAT | Posting date |
| KOART | Account type |
| AUFNR | Order |
| MATNR | Material |

Debits are positive and credits negative in the amount fields.

## Review questions
- How are debits and credits signed?
- Which field gives the posting period?

---
[Back to index](README.md)
