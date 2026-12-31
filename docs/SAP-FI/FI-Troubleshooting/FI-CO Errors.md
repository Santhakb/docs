# FI-CO Errors

## Overview
Check that the cost object exists, is valid on the date and is not locked.

## Diagram
```mermaid
flowchart TD
 S0["Note cost object"] --> S1["Check master and validity"] --> S2["Check locks"] --> S3["Check default assignment"] --> S4["Repost"]
```

## Common problems
| Symptom | Likely cause | Fix or check |
|---|---|---|
| Requires CO assignment | Cost account without cost object | Enter it or set defaults in `OKB9` |
| Cost center does not exist | Wrong controlling area or date | `KS03` |
| Locked | Posting lock | Master data indicators |
| Profit center blank | Derivation missing | Cost center, material or order |


## Review questions
- Where are default assignments set?
- Why check validity dates?

---
[Back to index](README.md)
