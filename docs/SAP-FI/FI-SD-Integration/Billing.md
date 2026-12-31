# Billing

## Overview
Billing creates the customer invoice and, in the standard flow, the accounting document that records receivable, revenue and tax.

## Diagram
```mermaid
flowchart TD
 R["Delivery or order"] --> B["Billing document VF01"]
 B --> Q{"Posting block or error?"}
 Q -->|No| A["Accounting document"]
 Q -->|Yes| V["Fix and release in VF02 or VFX3"]
```

## Common billing types
| Type | Use |
|---|---|
| F2 | Invoice |
| G2 | Credit memo |
| L2 | Debit memo |
| S1 | Invoice cancellation |
| RE | Credit for returns |

## Posting
Dr Customer (reconciliation account updates automatically), Cr Revenue, Cr Output tax.

## Transactions
`VF01` create, `VF02` change or release, `VF04` billing due list, `VF11` cancel.

## Review questions
- How do you correct a wrong posted invoice? (Cancel with VF11, then bill again.)
- What is delivery-related versus order-related billing?

---
[Back to index](README.md)
