# Asset Reconciliation

## Overview
Asset values must agree with the G/L balances and with physical assets.

## Diagram
```mermaid
flowchart TD
 R["Asset register"] --> C{"Equals G/L?"}
 R --> V{"Physically verified?"}
 C -->|No| I["Investigate"]
 V -->|No| I
```

## Checks
- Cost and accumulated depreciation by account, ledger and area.
- Asset history report against trial balance.
- Balances on clearing accounts.

Asset G/L accounts are reconciliation accounts, which limits manual postings.

## Review questions
- What two comparisons matter?
- Why check clearing accounts?

---
[Back to index](README.md)
