# Payment Errors (F110)

## Overview
The proposal log explains why items were or were not selected.

## Diagram
```mermaid
flowchart TD
 S0["Set parameters with additional log"] --> S1["Run proposal"] --> S2["Read log"] --> S3["Fix items or master data"] --> S4["Rerun"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Invoice not selected | Not due, blocked or outside parameters | Due date, block, company code |
| No valid payment method | Method missing on supplier or item | `BP` |
| No house bank | Bank determination or amount limits | `FBZP` |
| No payment file | Format or variant setup | Payment medium settings |


## Review questions
- Which log helps first?
- Where is bank determination set?

---
[Back to index](README.md)
