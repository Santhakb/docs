# Universal Journal Fundamentals

## Overview
The Universal Journal is the central line-item store of S/4HANA Finance. It brings financial accounting, controlling, asset and margin data together in table **ACDOCA**, reducing the need to reconcile separate ledgers.

## Diagram
```mermaid
flowchart TD
 FI["General Ledger"] --> U["Universal Journal<br/>ACDOCA"]
 CO["Controlling"] --> U
 AA["Asset Accounting"] --> U
 ML["Material Ledger"] --> U
 PA["Margin Analysis"] --> U
 U --> R["Financial and management reporting"]
```

## ECC and S/4HANA
| SAP ECC | S/4HANA |
|---|---|
| Separate FI, CO, AA and other tables | Common line-item table |
| Totals and index tables | Totals calculated from line items |
| Reconciliation between FI and CO | Largely unified |

## Review questions
- What problem does the Universal Journal solve?
- Which table is at its center?

---
[Back to index](README.md)
