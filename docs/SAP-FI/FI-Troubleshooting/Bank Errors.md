# Bank Statement Errors

## Overview
Separate file import problems from posting and matching problems.

## Diagram
```mermaid
flowchart TD
 S0["Import with FF_5"] --> S1["Check file and account"] --> S2["Review FEBAN"] --> S3["Fix rules"] --> S4["Reprocess"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Import fails | Wrong format or duplicate statement | Format and statement number |
| Balance mismatch | Missing statement or opening balance | Compare with bank |
| Not posted | No posting rule for external code | Electronic bank statement configuration |
| Not cleared | Reference not identified | Search strings and algorithm |


## Review questions
- What is the difference between import and posting errors?
- Where are items reprocessed?

---
[Back to index](README.md)
