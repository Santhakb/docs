# AP Errors

## Overview
Supplier invoice errors usually come from master data, duplicates or purchase order matching.

## Diagram
```mermaid
flowchart TD
 S0["Check supplier BP"] --> S1["Check company code role"] --> S2["Check invoice data"] --> S3["Check PO match"] --> S4["Post"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Supplier not defined in company code | Missing company code data | `BP` |
| Duplicate invoice warning | Same supplier, reference, amount and date | Verify before proceeding |
| Invoice blocked | Price or quantity variance | `MRBR` |
| Posting blocked | Supplier block | Review block reason |


## Review questions
- How are duplicates detected?
- Where are blocked invoices released?

---
[Back to index](README.md)
