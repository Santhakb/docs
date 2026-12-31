# BSEG and Compatibility

## Overview
BSEG holds the accounting **entry view** lines. It remains important for open item management, clearing, tax and payments, while ACDOCA serves ledger reporting.

## Diagram
```mermaid
flowchart LR
 D["Posting"] --> E["Entry view<br/>BSEG"]
 D --> G["General ledger view<br/>ACDOCA"]
```

## Differences
| BSEG | ACDOCA |
|---|---|
| Entry view | Ledger view |
| No ledger field | Ledger specific |
| Up to 999 lines per document | Six-character line numbering |

## Compatibility
Several old totals and index tables, such as GLT0, FAGLFLEXT, BSIS and BSID, are served through compatibility views. Custom programs that write to or depend on them need review during migration. Some postings, such as extension ledger entries, have no BSEG lines.

## Review questions
- Is BSEG removed in S/4HANA? (No.)
- Why might the two views show different line counts?

---
[Back to index](README.md)
