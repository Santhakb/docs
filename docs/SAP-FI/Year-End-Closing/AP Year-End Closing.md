# AP Year-End Closing

## Overview
AP closing confirms that all supplier liabilities are complete, correct and properly classified.

## Diagram
```mermaid
flowchart TD
 A["Post pending invoices"] --> B["Clear paid items F-44"] --> C["Review debit balances"] --> D["Confirm supplier balances"] --> E["Valuate and reclassify"] --> F["Reconcile with G/L"]
```

## Checks
| Check | T-code |
|---|---|
| Supplier line items | FBL1N |
| Balances | FK10N |
| Automatic clearing | F.13 |
| Reclassification | FAGLF101 |

A supplier with a debit balance is usually shown as an asset on the Balance Sheet.

## Review questions
- Why reclassify supplier debit balances?
- How do you confirm AP completeness?

---
[Back to index](README.md)
