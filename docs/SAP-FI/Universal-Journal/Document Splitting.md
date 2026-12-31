# Document Splitting

## Overview
Splitting distributes lines by characteristics such as profit center and segment, so each can balance.

## Diagram
```mermaid
flowchart TD
 I["Invoice: two expense lines, one vendor line"] --> S["Splitting"]
 S --> A["Vendor 6,000 to PC A"]
 S --> B["Vendor 4,000 to PC B"]
```

## Example (tax ignored)
| View | Line | PC | Amount |
|---|---|---|---|
| Entry | Expense | A | 6,000 |
| Entry | Expense | B | 4,000 |
| Entry | Vendor | blank | -10,000 |
| Ledger | Vendor | A | -6,000 |
| Ledger | Vendor | B | -4,000 |

Methods include active, passive (inheritance) splitting and zero-balance clearing.

## Review questions
- Why split the vendor line?
- What does zero-balance clearing do?

---
[Back to index](README.md)
