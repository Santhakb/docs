# Account Determination Errors

## Overview
Automatic postings need a G/L account for the specific combination of keys.

## Diagram
```mermaid
flowchart TD
 S0["Note key in message"] --> S1["Identify area MM, SD, asset or tax"] --> S2["Open configuration"] --> S3["Add or correct account"] --> S4["Test"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| MM account missing | No entry for transaction key and valuation class | `OBYC` |
| Revenue account missing | No matching VKOA entry | `VKOA` |
| Asset account missing | Account determination incomplete | `AO90` |
| Exchange difference account missing | Not maintained | `OBA1` |


## Review questions
- Which transaction covers MM?
- Why test after a change?

---
[Back to index](README.md)
