# GR/IR Reconciliation

## Overview
The GR/IR account holds differences between goods received and invoices received. It must be analyzed at year-end.

## Diagram
```mermaid
flowchart TD
 A["GR/IR balance"] --> B{"What is missing?"}
 B -->|GR without invoice| C["Liability for goods not billed"]
 B -->|Invoice without GR| D["Goods in transit or missing GR"]
 C --> E["Follow up, clear or reclassify"]
 D --> E
```

## Entries
| Event | Debit | Credit |
|---|---|---|
| Goods receipt | Inventory | GR/IR |
| Invoice receipt | GR/IR | Supplier |

## Tools
`F.13` clears matching items, `MR11` maintains GR/IR differences where no more receipts or invoices are expected, and `FAGLF101` or `F.19` regroups for reporting, depending on release.

## Review questions
- Why should MR11 be used carefully?
- How is an uninvoiced receipt shown on the Balance Sheet?

---
[Back to index](README.md)
