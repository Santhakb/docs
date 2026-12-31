# Foreign Currency Errors

## Overview
Check rate, rate type, date and account assignment.

## Diagram
```mermaid
flowchart TD
 S0["Check currency and date"] --> S1["Check OB08"] --> S2["Check valuation settings"] --> S3["Test run"] --> S4["Update"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Rate missing | No rate for date and type | `OB08` |
| Implausible amount | Wrong quotation or factor | Ratios and rate |
| Account missing | Difference accounts not set | `OBA1` |
| Item not valuated | Selection or account settings | Valuation log |


## Review questions
- What can cause a hugely wrong value?
- Why test first?

---
[Back to index](README.md)
