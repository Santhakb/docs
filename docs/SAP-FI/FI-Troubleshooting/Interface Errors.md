# Interface Errors

## Overview
Find where the message stopped: sender, middleware or receiver.

## Diagram
```mermaid
flowchart TD
 S0["Find message"] --> S1["Read status"] --> S2["Fix data or connection"] --> S3["Reprocess"] --> S4["Reconcile"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| IDoc failed | Application or mapping error | `WE02`, `BD87` |
| API call rejected | Data or authorization | Application logs, `SLG1` |
| Job failed | Program or variant | `SM37` |
| Duplicate posting | Message sent twice | Check reference before reprocessing |


## Review questions
- Where are IDocs monitored?
- Why reconcile after reprocessing?

---
[Back to index](README.md)
