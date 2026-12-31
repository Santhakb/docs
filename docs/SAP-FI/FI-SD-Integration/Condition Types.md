# Condition Types

## Overview
A condition type represents a price element such as base price, discount, freight or tax. A **pricing procedure** arranges condition types in calculation order.

## Diagram
```mermaid
flowchart TD
 A["Base price PR00 or PPR0: 10,000"] --> B["Discount K007: -500"]
 B --> C["Freight: +200"]
 C --> D["Net value: 9,700"]
 D --> E["Tax 18%: 1,746"]
 E --> F["Total: 11,446"]
```

## Configuration
| Task | T-code |
|---|---|
| Condition types | V/06 |
| Pricing procedure | V/08 |
| Maintain condition records | VK11 |

## Cost condition
`VPRS` or `PCIP` shows internal cost for margin and is statistical, so it does not post revenue.

Condition type names vary by system.

## Review questions
- What is the difference between a condition type and a condition record?
- What is a statistical condition?

---
[Back to index](README.md)
