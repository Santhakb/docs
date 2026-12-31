# Tax Errors

## Overview
Check the tax code, its procedure and its account assignment.

## Diagram
```mermaid
flowchart TD
 S0["Identify tax code"] --> S1["Check FTXP"] --> S2["Check G/L tax category"] --> S3["Check OB40"] --> S4["Recalculate"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Tax code not allowed | G/L tax category mismatch | `FS00` |
| Tax code missing | Not created for the country | `FTXP` |
| Account missing | Tax account not assigned | `OB40` |
| Wrong amount | Rate, base or condition record | Simulate and check records |


## Review questions
- Where is the tax category?
- What can cause a wrong amount?

---
[Back to index](README.md)
