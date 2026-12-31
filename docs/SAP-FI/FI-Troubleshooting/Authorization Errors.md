# Authorization Errors

## Overview
Find the failed authorization object, then request access through the approved process.

## Diagram
```mermaid
flowchart TD
 S0["Error occurs"] --> S1["Run SU53 immediately"] --> S2["Trace if needed"] --> S3["Security reviews"] --> S4["Retest"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| No authorization for transaction | Role missing | `SU53` |
| No access to company code | Organizational value missing | Role values |
| App tile missing | Catalog or space not assigned | Fiori role |
| App loads with error | Backend service authorization | Gateway error log and trace |


## Review questions
- Why run SU53 at once?
- Should you grant broad access to fix it? (No.)

---
[Back to index](README.md)
