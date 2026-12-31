# FI-SD Errors

## Overview
Start from the billing document and check why it did not release to accounting.

## Diagram
```mermaid
flowchart TD
 S0["Open billing VF03"] --> S1["Check document flow"] --> S2["Run account determination analysis"] --> S3["Fix data"] --> S4["Release VF02"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| No accounting document | Block or error | `VFX3` |
| Revenue account missing | VKOA or assignment group | `VKOA`, BP and material |
| Tax wrong | Classification or condition record | Pricing analysis |
| Wrong profit center | Derivation in sales document | Item data |


## Review questions
- Where are blocked invoices listed?
- Which analysis explains account selection?

---
[Back to index](README.md)
