# Sales Organization

## Overview
The sales organization is the SD unit responsible for selling products and for sales conditions. Each sales organization belongs to **exactly one company code**, while one company code can have many sales organizations. This link tells SD where to post revenue.

## Diagram
```mermaid
flowchart TD
 C["Client"] --> CC["Company Code 1000"]
 CC --> S1["Sales Org 1000<br/>Domestic"]
 CC --> S2["Sales Org 2000<br/>Export"]
 S1 --> DC["Distribution Channel"]
 DC --> DV["Division"]
```

## Configuration
| Task | T-code |
|---|---|
| Define sales organization | OVX5 |
| Assign to company code | OVX3 |
| Set up sales area | OVXG |

## Sales area
Sales area = Sales organization + Distribution channel + Division. Every sales order is created in one sales area.

## Review questions
- Can one sales organization post to two company codes? (No.)
- What makes up a sales area?

---
[Back to index](README.md)
