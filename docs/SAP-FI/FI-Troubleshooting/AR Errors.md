# AR Errors

## Overview
Check the customer master, the open items and the difference amounts.

## Diagram
```mermaid
flowchart TD
 S0["Check customer BP"] --> S1["Check open items FBL5N"] --> S2["Check amounts and currency"] --> S3["Clear or correct"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Customer not in company code | Missing role data | `BP` |
| Cannot clear | Difference beyond tolerance | Post partial or residual payment |
| Item not found | Wrong account or already cleared | `FBL5N` |
| Wrong due date | Payment terms or baseline date | Check the document |


## Review questions
- How do partial and residual payments differ?
- What does tolerance control?

---
[Back to index](README.md)
