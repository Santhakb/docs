# Outbound Delivery

## Overview
The outbound delivery starts shipping. It covers picking, packing and goods issue. Creating a delivery posts nothing to FI; the posting happens at goods issue.

## Diagram
```mermaid
flowchart LR
 SO["Sales Order"] --> D["Create Delivery<br/>VL01N"] --> P["Picking"] --> K["Packing"] --> G["Post Goods Issue"]
```

## Key data
- Shipping point, which is responsible for shipping.
- Plant and storage location.
- Picked quantity, which normally must match the delivery quantity before goods issue.

## Transactions
`VL01N` create, `VL02N` change and post goods issue, `VL06O` delivery monitor.

## Review questions
- Which step in delivery creates an FI document?
- What is a shipping point?

---
[Back to index](README.md)
