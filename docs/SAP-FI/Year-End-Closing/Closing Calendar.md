# Closing Calendar

## Overview
A closing calendar lists each closing task, its owner, due date and dependency. SAP options include Closing Cockpit and SAP Advanced Financial Closing.

## Diagram
```mermaid
gantt
 title Sample close for a March year-end
 dateFormat YYYY-MM-DD
 section Preparation
 Master data and open item review :a, 2027-03-15, 10d
 section Closing
 Subledger close :b, 2027-04-01, 5d
 Adjustments and valuation :c, after b, 4d
 section Reporting
 Review and statements :d, after c, 5d
```

## Sample task list
| Task | Owner | Depends on |
|---|---|---|
| Post depreciation | Asset team | Asset postings complete |
| FX valuation | GL team | Exchange rates loaded |
| Financial statements | GL team | All adjustments |

Dates are illustrative.

## Review questions
- Why record task dependencies?
- Who should own each task?

---
[Back to index](README.md)
