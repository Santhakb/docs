# Posting Period Errors

## Overview
The posting date determines the fiscal period, which must be open for the account type.

## Diagram
```mermaid
flowchart TD
 S0["Note posting date"] --> S1["Find fiscal period"] --> S2["Find posting period variant"] --> S3["Check OB52"] --> S4["Correct date or open period"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Period not open | Closed for that account type | Check all relevant lines, including the + row |
| Wrong period derived | Posting date or fiscal year variant | Verify the date and `OB29` |
| MM period error | Material period differs | `MMRV`, `MMPV` |
| Only some users can post | Authorization group on period | Security and period settings |


## Review questions
- Which date sets the period?
- Should you reopen a period without approval? (No.)

---
[Back to index](README.md)
