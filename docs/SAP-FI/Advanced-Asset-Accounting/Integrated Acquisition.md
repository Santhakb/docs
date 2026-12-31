# Integrated Acquisition through MM

## Overview
A purchase order with account assignment A buys the asset through MM.

## Diagram
```mermaid
flowchart LR
 PO["PO, account assignment A"] --> GR["Goods receipt"] --> IR["Invoice receipt"] --> P["Payment"]
```

## Typical flow with valuated goods receipt
| Step | Debit | Credit |
|---|---|---|
| GR | Asset | GR/IR |
| IR | GR/IR | Supplier |

S/4HANA also uses a technical clearing account to split the posting between accounting principles. A non-valuated receipt capitalizes at invoice instead.

## Review questions
- Which account assignment category is used?
- Why is there a technical clearing account?

---
[Back to index](README.md)
