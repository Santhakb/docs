# Troubleshooting Universal Journal Documents

## Overview
Start with the document, then compare the entry view with the ledger view.

## Diagram
```mermaid
flowchart TD
 S["Issue reported"] --> D["Display FB03"] --> E["Compare entry view and G/L view"] --> Q{"What is wrong?"}
 Q --> A["Missing profit center: derivation"]
 Q --> B["Missing ledger line: ledger settings"]
 Q --> C["Wrong amount: currency and rate"]
```

## Common issues
| Symptom | Check |
|---|---|
| Blank segment | Profit center master and splitting |
| Report total doubled | Ledger filter |
| CO field missing | Account type and derivation |
| Difference in currency | Rate type, date, currency settings |

Correct wrong postings by reversal and reposting, not by changing tables.

## Review questions
- Which view do you check for splitting results?
- Why never edit ACDOCA directly?

---
[Back to index](README.md)
