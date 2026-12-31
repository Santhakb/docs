# Universal Journal Integration

## Overview
Asset transactions are written to ACDOCA with asset number, ledger and account.

## Diagram
```mermaid
flowchart LR
 T["Asset transaction"] --> A["ACDOCA<br/>ANLN1, ANLN2, RLDNR"] --> R["Asset and financial reports"]
```

## Points
- Each ledger has its own values.
- Planned depreciation is stored separately until posted.
- Reports can drill from balance to asset.

## Review questions
- Which fields identify the asset?
- Where do planned values differ from posted ones?

---
[Back to index](README.md)
