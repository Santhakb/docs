# Reconciliation

## Overview
Source and target must be compared to prove replication is complete and correct.

## Diagram
```mermaid
flowchart LR
 S["Source totals"] --> C{"Match?"}
 T["Target totals"] --> C
 C -->|No| D["Drill to documents"]
```

## Compare
- Document counts.
- G/L balances after mapping.
- AR and AP open items.
- Unprocessed messages.

Central Finance provides comparison reports. Differences can arise from timing, mapping and currency.

## Review questions
- What should be compared?
- Give two causes of differences.

---
[Back to index](README.md)
