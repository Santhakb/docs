# Accruals and Provisions

## Overview
Accruals record expenses or income belonging to this year but not yet billed. Provisions record liabilities of uncertain amount or timing.

## Diagram
```mermaid
flowchart TD
 E["Year-end obligation"] --> Q{"Amount and timing certain?"}
 Q -->|Largely certain| A["Accrual"]
 Q -->|Estimated| P["Provision"]
 A --> R["Reverse in new year FBS1 and F.81"]
```

## Entries
| Case | Debit | Credit |
|---|---|---|
| Unbilled electricity 20,000 | Electricity expense | Accrued expenses |
| Legal claim 100,000 | Legal expense | Provision |

## Review questions
- Why reverse accruals?
- When is a provision recognized?

---
[Back to index](README.md)
