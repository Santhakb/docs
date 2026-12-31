# Reconciliation

## Overview
One line-item source removes much FI-CO reconciliation, but checks against subledger views, other modules and interfaces are still needed.

## Diagram
```mermaid
flowchart TD
 U["ACDOCA"] --> C1{"Matches entry view?"}
 U --> C2{"Matches subledger totals?"}
 U --> C3{"Matches source system?"}
 C1 --> X["Investigate differences"]
 C2 --> X
 C3 --> X
```

## Checks
- Compare balances for the same ledger, period and currency.
- Reconcile inventory and GR/IR with MM.
- Verify interface totals.
- Use the consistency check reports available in your release, only with support guidance for any correction.

## Review questions
- Does the Universal Journal remove all reconciliation? (No.)
- What must be equal before comparing?

---
[Back to index](README.md)
