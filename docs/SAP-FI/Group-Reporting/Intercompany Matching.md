# Intercompany Matching

## Overview
Matching compares internal transactions reported by two units before elimination.

## Diagram
```mermaid
flowchart LR
 A["A receivable 100"] --> M{"Match?"}
 B["B payable 95"] --> M
 M --> D["Difference 5: resolve"]
```

## Points
Use partner unit, reference, currency and amount. Intercompany Matching and Reconciliation is available in supported releases. Fix differences at source where possible.

## Review questions
- What identifies the partner?
- Where should errors be fixed?

---
[Back to index](README.md)
