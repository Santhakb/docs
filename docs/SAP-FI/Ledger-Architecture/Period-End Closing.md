# Closing by Ledger

## Overview
Some closing steps are common to all ledgers, while valuation and adjustments can be ledger specific.

## Diagram
```mermaid
flowchart LR
 C["Common subledger postings"] --> V["Valuation per principle"] --> A["Ledger adjustments"] --> R["Review each ledger"] --> P["Close periods"]
```

## Points
- `OB52` controls posting periods; non-leading ledgers can have their own variant.
- Check depreciation and FX results in every ledger.
- Close a ledger only after its adjustments are complete.

## Review questions
- Which steps are ledger specific?
- Can periods differ by ledger?

---
[Back to index](README.md)
