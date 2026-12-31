# FI-MM Errors

## Overview
Trace the material document, invoice and accounting document together.

## Diagram
```mermaid
flowchart TD
 S0["Check PO history"] --> S1["Check GR and IR"] --> S2["Check OBYC"] --> S3["Correct source document"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| GR/IR balance remains | Quantity mismatch | PO history, `MR11` with care |
| Account missing | OBYC entry missing | Material valuation class |
| Price difference unexpected | Invoice price differs from PO or standard | Price control |
| Period error | MM period closed | `MMRV` |


## Review questions
- Where do you see GR and IR together?
- What does price control affect?

---
[Back to index](README.md)
