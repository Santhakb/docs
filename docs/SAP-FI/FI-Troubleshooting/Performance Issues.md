# Performance Issues

## Overview
Measure and narrow the problem before changing anything.

## Diagram
```mermaid
flowchart TD
 S0["Reproduce"] --> S1["Narrow selection"] --> S2["Trace"] --> S3["Involve basis or developer"] --> S4["Retest"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Slow report | Broad selection | Filter ledger, company code, period |
| Slow custom program | Inefficient database access | `ST05`, `SAT` |
| Slow posting | Custom logic or locks | Trace and `SM12` |
| Short dump | Program error or resource limit | `ST22` |


## Review questions
- What should you do before tracing?
- Which transaction shows dumps?

---
[Back to index](README.md)
