# FI Document Generation from Billing

## Overview
When a billing document is released to accounting, SAP builds the FI document from billing data and configuration.

## Diagram
```mermaid
sequenceDiagram
 participant SD as Billing (SD)
 participant AD as Account determination
 participant FI as Accounting (FI)
 SD->>AD: Send pricing, tax and customer data
 AD->>FI: G/L accounts and tax code
 FI-->>SD: Accounting document number
```

## Line sources
| Line | Source |
|---|---|
| Customer | Payer and reconciliation account |
| Revenue | VKOA |
| Tax | Tax code and OB40 |
| Profit center | Derived from the sales document item |

## Traceability
Use document flow in `VA03` or `VF03`. The billing number is usually carried as reference. In S/4HANA line items are stored in `ACDOCA`.

## Copy control
`VTFL` (delivery to billing) and `VTFA` (order to billing) control what data is copied.

## Review questions
- How do you find the FI document from an invoice?
- What controls data copied into billing?

---
[Back to index](README.md)
