# Performance

## Overview
SAP HANA stores data by column in memory, so totals can be calculated from line items when needed.

## Diagram
```mermaid
flowchart LR
 Q["Report query"] --> F["Filter early"] --> C["Read only required columns"] --> G["Aggregate in HANA"] --> R["Result"]
```

## Good practice
- Filter by ledger, company code, year and period.
- Select only the fields you need.
- Push calculations into CDS views.
- Plan archiving and data aging with your basis team.

## Review questions
- Why does column storage help totals?
- Why avoid SELECT * on ACDOCA?

---
[Back to index](README.md)
