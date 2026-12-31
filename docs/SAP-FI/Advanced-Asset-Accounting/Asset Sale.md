# Asset Sale

## Overview
A sale retires the asset against revenue and records a gain or loss.

## Diagram
```mermaid
flowchart TD
 P["Sale price"] --> C{"Compare with book value"}
 C -->|Higher| G["Gain"]
 C -->|Lower| L["Loss"]
```

## Example (tax ignored)
Cost 100,000, accumulated depreciation 60,000, sale price 50,000. Book value is 40,000, so the gain is 10,000.

## Transactions
`F-92` with a customer, `ABAON` without a customer.

## Review questions
- How is gain calculated?
- Which transaction involves a customer?

---
[Back to index](README.md)
