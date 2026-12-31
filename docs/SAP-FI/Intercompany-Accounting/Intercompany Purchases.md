# Intercompany Purchases

## Overview
One company buys goods from another using a stock transport order or a normal purchase order with sales order integration.

## Diagram
```mermaid
flowchart LR
 PO["PO in Company A"] --> D["Delivery by Company B"] --> GR["Goods receipt A"] --> BL["Billing B"] --> IR["Invoice receipt A"]
```

## Accounting in A
| Step | Debit | Credit |
|---|---|---|
| Goods receipt | Inventory | GR/IR |
| Invoice receipt | GR/IR | Intercompany payable |

Ownership transfer timing can leave goods in transit.

## Review questions
- What causes goods in transit?
- What clears GR/IR?

---
[Back to index](README.md)
