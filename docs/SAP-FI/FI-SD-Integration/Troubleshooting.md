# Troubleshooting Revenue and Tax Postings

## Overview
Most FI-SD errors come from missing master data or configuration. Start at the billing document and follow the data backwards.

## Diagram
```mermaid
flowchart TD
 S["No accounting document"] --> E{"Error type?"}
 E -->|Account| V["Check VKOA and assignment groups"]
 E -->|Tax| T["Check classifications, VK11, FTXP, OB40"]
 E -->|Period| P["Check posting period OB52"]
 E -->|Customer| B["Check BP company code data"]
 V --> R["Release in VF02"]
 T --> R
 P --> R
 B --> R
```

## Common problems
| Symptom | Likely cause | What to check |
|---|---|---|
| Account determination error | No VKOA entry | Account determination analysis in the billing document |
| Wrong revenue G/L | Wrong assignment group or key | BP, material master, pricing procedure |
| Tax missing or wrong | Classification or record missing | Pricing analysis |
| Period not open | Period closed | OB52 |
| Blocked from accounting | Posting block | VFX3 |

After a master data fix, the existing billing document may need to be cancelled and recreated, because some values are already copied into it.

## Review questions
- Which tool shows why VKOA failed?
- When must you cancel and rebill?

---
[Back to index](README.md)
