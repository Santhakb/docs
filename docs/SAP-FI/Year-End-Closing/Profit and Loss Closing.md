# Profit and Loss Closing

## Overview
In SAP, income and expense accounts do not need a manual closing entry. Balance carryforward moves their net result to retained earnings and starts them at zero in the new year.

## Diagram
```mermaid
flowchart LR
 R["Revenue 900,000"] --> N["Net profit 200,000"]
 E["Expenses 700,000"] --> N
 N --> RE["Retained earnings"]
```

## Before carryforward
- Post all accruals, depreciation and valuations.
- Review unusual movements against last year.
- Confirm each P&L account is marked correctly in its master data with a retained earnings account type.

## Review questions
- What happens to P&L balances in the new year?
- What is net profit in the example?

---
[Back to index](README.md)
