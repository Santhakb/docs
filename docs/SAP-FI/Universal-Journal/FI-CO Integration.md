# FI-CO Integration

## Overview
A single line can carry both the G/L account and controlling objects. Cost elements are maintained as G/L accounts, including secondary ones.

## Diagram
```mermaid
flowchart LR
 E["Expense posting"] --> L["ACDOCA line<br/>G/L account + cost center + profit center"]
 A["CO allocation"] --> L2["ACDOCA lines<br/>secondary cost account"]
 L --> R["One source for FI and CO"]
 L2 --> R
```

## Example
| Line | Account | Cost center | Amount |
|---|---|---|---|
| Debit | Electricity expense | CC1000 | 5,000 |
| Credit | Bank | none | -5,000 |

Allocations between cost centers use secondary cost accounts and do not change total company profit.

## Review questions
- Where are secondary cost elements maintained?
- Why is FI-CO reconciliation simpler?

---
[Back to index](README.md)
