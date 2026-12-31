# AR Year-End Closing

## Overview
AR closing verifies receivables and assesses how much may not be collected.

## Diagram
```mermaid
flowchart TD
 A["Post receipts and clear"] --> B["Aging analysis"] --> C["Confirm customer balances"] --> D["Doubtful debt provision"] --> E["Reclassify credit balances"] --> F["Reconcile with G/L"]
```

## Checks
| Check | T-code |
|---|---|
| Customer line items | FBL5N |
| Balances | FD10N |
| Clearing | F-32, F.13 |

## Example provision
| Debit | Credit |
|---|---|
| Bad debt expense 50,000 | Allowance for doubtful debts 50,000 |

Under Ind AS 109 and IFRS 9, provisions use an expected credit loss approach.

## Review questions
- What is an aging report used for?
- How is a provision different from a write-off?

---
[Back to index](README.md)
