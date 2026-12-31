# Initial Load

## Overview
The initial load brings existing balances, open items and selected history into the central system.

## Diagram
```mermaid
flowchart TD
 A["Set up configuration and mapping"] --> B["Simulate"] --> C["Load balances and open items"] --> D["Load line history"] --> E["Reconcile"]
```

## Points
- Agree how much history is needed.
- Run simulation and fix errors first.
- Plan the order of CO and FI loads according to SAP guidance.
- Sign off reconciliation before going live.

## Review questions
- What is loaded initially?
- Why simulate?

---
[Back to index](README.md)
