# Asset Year-End Closing

## Overview
Year-end closing confirms all asset postings and depreciation, then closes the year.

## Diagram
```mermaid
flowchart LR
 A["Settle AuC"] --> B["Depreciation run"] --> C["Reconcile"] --> D["Close asset year"]
```

## Transactions
`AJAB`, or `FAA_CMP` in newer releases. Balance carryforward is done with `FAGLGVTR`.

Incomplete assets and errors must be fixed before closing.

## Review questions
- What blocks closing?
- What does carryforward do?

---
[Back to index](README.md)
