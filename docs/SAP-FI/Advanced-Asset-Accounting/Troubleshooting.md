# Troubleshooting Depreciation and Posting

## Overview
Read the error message and log, then check master data, configuration and periods.

## Diagram
```mermaid
flowchart TD
 E["Error"] --> D["Depreciation: key, life, start date"]
 E --> A["Account: AO90"]
 E --> P["Period: OB52 and asset year"]
```

## Common issues
| Symptom | Check |
|---|---|
| No depreciation | Deactivation, key, start date |
| Missing account | Account determination |
| Cannot post to year | Fiscal year closed or not open |
| Ledger values differ unexpectedly | Area and ledger assignment |

## Review questions
- Why might an asset show no depreciation?
- Where is account determination checked?

---
[Back to index](README.md)
