# Customer Master (Business Partner)

## Overview
In S/4HANA the customer is maintained as a **Business Partner (BP)** using transaction `BP`. One BP can hold several roles. The old `XD01` and `FD01` transactions are replaced by it.

## Diagram
```mermaid
flowchart TD
 BP["Business Partner"] --> G["General data<br/>name, address, tax numbers"]
 BP --> F["Role FLCU00<br/>FI Customer"]
 BP --> S["Role FLCU01<br/>Customer (Sales)"]
 F --> CC["Company code data<br/>reconciliation account, payment terms"]
 S --> SA["Sales area data<br/>pricing, shipping, billing, tax"]
```

## Data levels
| Level | Key fields | Used by |
|---|---|---|
| General | Name, address, tax number | All |
| Company code | Reconciliation account, payment terms, dunning | FI |
| Sales area | Currency, incoterms, account assignment group, partner functions | SD |

## Partner functions
- **Sold-to party** places the order.
- **Ship-to party** receives the goods.
- **Bill-to party** receives the invoice.
- **Payer** pays. The receivable is posted to the payer.

## Review questions
- What happens if the FLCU00 role is missing? (Accounting cannot post to the customer for that company code.)
- Which partner carries the receivable?

---
[Back to index](README.md)
