# Leading Ledger

## Overview
The leading ledger is the primary accounting view. Its standard code is **0L**, and it is assigned to all company codes. There is one leading ledger.

## Diagram
```mermaid
flowchart LR
 L["0L Leading ledger"] --> C1["Company code 1000"]
 L --> C2["Company code 2000"]
 L --> R["Usually the group accounting principle"]
```

## Characteristics
- Takes fiscal year and posting period variants from company code settings.
- Often carries the group reporting principle, such as IFRS or Ind AS.
- Is the default for integration with controlling.

## Review questions
- What is the standard leading ledger code?
- How many leading ledgers can exist?

---
[Back to index](README.md)
