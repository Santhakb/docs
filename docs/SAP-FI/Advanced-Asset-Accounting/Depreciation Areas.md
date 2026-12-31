# Depreciation Areas

## Overview
A depreciation area calculates and stores asset values for one purpose.

## Diagram
```mermaid
flowchart LR
 AS["Asset"] --> A1["01 Book area<br/>leading ledger"]
 AS --> A2["Local GAAP area<br/>other ledger"]
 AS --> A3["Tax or reporting area"]
```

## Settings (`OADB`)
- Link to ledger group or accounting principle.
- Whether it posts to the G/L.
- Rules for taking over values from another area.
- Permitted negative or positive values.

## Review questions
- Must every area post to G/L?
- What links an area to a ledger?

---
[Back to index](README.md)
