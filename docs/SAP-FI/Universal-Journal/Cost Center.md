# Cost Center

## Overview
A cost center shows where a cost was incurred. It is stored in field RCNTR.

## Diagram
```mermaid
flowchart TD
 E["Expense line"] --> C["Cost center RCNTR"]
 C --> PC["Profit center"]
 C --> FA["Functional area"]
```

## Example
| Cost center | Expense |
|---|---|
| Administration | 40,000 |
| Production | 75,000 |

Balance sheet lines normally have no cost center.

## Review questions
- Which field stores the cost center?
- What can be derived from it?

---
[Back to index](README.md)
