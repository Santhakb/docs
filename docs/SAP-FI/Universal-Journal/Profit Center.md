# Profit Center

## Overview
A profit center is an internal responsibility unit. It is stored in field PRCTR for internal profitability reporting.

## Diagram
```mermaid
flowchart TD
 O["Cost center, material, order or sales item"] -->|"derives"| P["Profit center"]
 P --> J["ACDOCA PRCTR"]
 J --> R["Profit center P&L"]
```

## Points
- Partner profit center is stored in PPRCTR.
- Balance sheet reporting by profit center generally relies on document splitting.
- Missing derivation gives blank or default values.

## Review questions
- Where can a profit center be derived from?
- How does it differ from a cost center?

---
[Back to index](README.md)
