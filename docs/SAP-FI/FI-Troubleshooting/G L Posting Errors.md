# G/L Posting Errors

## Overview
Read the message number and long text first, then check the document data and G/L master.

## Diagram
```mermaid
flowchart TD
 S0["Read message"] --> S1["Check G/L master FS00"] --> S2["Check period and document type"] --> S3["Correct"] --> S4["Simulate and post"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Balance not zero | Debits differ from credits | Simulate and review lines |
| Account cannot be posted to | Posting block or missing company code segment | `FS00` |
| Manual posting not allowed | Reconciliation or automatic-only account | Use the subledger or correct process |
| Tolerance exceeded | Employee or account limit | `OBA0`, `OB57` and authorization |


## Review questions
- Where do you check a posting block?
- Why simulate first?

---
[Back to index](README.md)
