# Balance Carryforward

## Overview
Carryforward creates opening balances for the new fiscal year.

## Diagram
```mermaid
flowchart TD
 Y["Closing balances"] --> T{"Account type"}
 T -->|Balance sheet| B["Same account opening balance"]
 T -->|P and L| R["Net to retained earnings"]
```

## Transaction
`FAGLGVTR`, or the Fiori app Carry Forward Balances. Run a test first.

## Notes
- It can be run before the old year is finally closed.
- Later postings to the old year normally update carried balances automatically once carryforward has run.
- In S/4HANA, review the ledger and subledger scope offered by your release.

## Review questions
- Why run in test mode?
- Which balances are carried to the same account?

---
[Back to index](README.md)
