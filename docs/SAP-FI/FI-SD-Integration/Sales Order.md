# Sales Order

## Overview
The sales order records what the customer wants, how much, at what price and when. It does **not** create an FI document, but it decides data used later: price, tax, account assignment and profit center.

## Diagram
```mermaid
flowchart TD
 I["Inquiry"] --> Q["Quotation"] --> O["Sales Order VA01"]
 O --> P["Pricing"]
 O --> A["Availability check"]
 O --> CR{"Credit check OK?"}
 CR -->|Yes| DL["Delivery"]
 CR -->|No| BL["Blocked for review"]
```

## Structure
| Level | Examples |
|---|---|
| Header | Customer, sales area, payment terms |
| Item | Material, quantity, price, tax |
| Schedule line | Delivery date and quantity |

## Transactions
`VA01` create, `VA02` change, `VA03` display, `VA05` list.

## Review questions
- Why is there no accounting entry at order stage?
- Which data from the order affects FI later?

---
[Back to index](README.md)
