# Financial Reporting Errors

## Overview
Align selection criteria before looking for data errors.

## Diagram
```mermaid
flowchart TD
 S0["Match ledger, period, currency"] --> S1["Compare trial balance"] --> S2["Find account"] --> S3["Drill to documents"] --> S4["Correct"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Account not assigned | Missing in statement version | `OB58` |
| Totals differ | Different ledger or period | Selection filters |
| Subledger differs from G/L | Reconciliation or selection issue | Line items by account |
| Opening balance wrong | Carryforward issue | `FAGLGVTR` |


## Review questions
- What do you align first?
- Where are accounts assigned?

---
[Back to index](README.md)
