# Asset Accounting Errors

## Overview
Check asset master data, account determination, ledgers and periods.

## Diagram
```mermaid
flowchart TD
 S0["Read message"] --> S1["Check asset AS03"] --> S2["Check areas and accounts"] --> S3["Check period and year"] --> S4["Repost or rerun"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Cannot acquire | Asset blocked or deactivated | `AS03` |
| No depreciation | Key, life or start date missing | `AW01N` |
| Account missing | Determination incomplete | `AO90` |
| Year error | Asset fiscal year closed or not opened | Year status |


## Review questions
- Which tool analyzes one asset?
- What stops depreciation?

---
[Back to index](README.md)
