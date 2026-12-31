# Field Status Errors

## Overview
Field control comes from both the G/L field status group and the posting key.

## Diagram
```mermaid
flowchart TD
 S0["Identify field"] --> S1["Check G/L field status group"] --> S2["Check posting key"] --> S3["Resolve conflict"] --> S4["Repost"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Required field missing | Field set as required | Enter the value |
| Field cannot be entered | Field suppressed | Review `OBC4` and `OB41` |
| Conflict error | Suppressed in one and required in the other | Make settings compatible |
| Fails only from MM or SD | Automatic posting does not supply the field | Fix derivation or field status |


## Review questions
- Which two controls combine?
- Which pair causes a conflict?

---
[Back to index](README.md)
