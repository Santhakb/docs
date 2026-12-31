# Intercompany Sales

## Overview
In cross-company sales, one company sells to an outside customer and another company of the group ships the goods.

## Diagram
```mermaid
flowchart LR
 C["External customer"] -->|"orders"| A["Selling company A"]
 B["Delivering company B"] -->|"ships"| C
 B -->|"internal invoice"| A
 A -->|"invoice"| C
```

## Accounting
| Company | Entry |
|---|---|
| A | Customer / Revenue |
| B | Intercompany receivable / Intercompany revenue |
| A | Intercompany expense / Intercompany payable |

S/4HANA also offers advanced intercompany sales processes in newer releases.

## Review questions
- Who invoices the external customer?
- Who receives the internal invoice?

---
[Back to index](README.md)
