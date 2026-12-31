# Extension Ledger Postings

## Overview
Postings to an extension ledger add to the base view without changing the base ledger.

## Diagram
```mermaid
sequenceDiagram
 participant U as Accountant
 participant E as Extension ledger
 participant R as Report
 U->>E: Post adjustment
 R->>E: Read extension entries
 Note over R: Base ledger entries are added
```

## Example
| Debit | Credit | Visible in |
|---|---|---|
| Expense 5,000 | Accrual 5,000 | Extension view only |

Use the ledger group of the extension ledger. Allowed transactions depend on the extension ledger type.

## Review questions
- Can the base ledger report see this entry?
- When is an extension ledger useful?

---
[Back to index](README.md)
