# Year-End Reporting

## Overview
Reporting turns the closed ledger into statements and supporting schedules.

## Diagram
```mermaid
flowchart TD
 TB["Trial balance"] --> FSV["Financial Statement Version"]
 FSV --> BS["Balance Sheet"]
 FSV --> PL["Profit and Loss"]
 BS --> CF["Cash flow and schedules"]
 PL --> CF
```

## Tools
| Task | T-code |
|---|---|
| Define statement structure | OB58 |
| Financial statements | F.01 or S_ALR_87012284 |
| Balances | FAGLB03 |

Check that no accounts are left unassigned in the statement version.

## Review questions
- What is a Financial Statement Version?
- Why compare with the prior year?

---
[Back to index](README.md)
