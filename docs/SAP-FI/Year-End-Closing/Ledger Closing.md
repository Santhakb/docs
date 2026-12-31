# Ledger Closing

## Overview
With parallel accounting, each ledger can reflect a different accounting principle and may need its own adjustments and review.

## Diagram
```mermaid
flowchart TD
 J["Universal Journal"] --> L["Leading ledger 0L<br/>for example Ind AS"]
 J --> N["Non-leading ledger<br/>for example local or tax view"]
 L --> R1["Statements"]
 N --> R2["Statements"]
```

## Per ledger
- Depreciation areas and FX valuation.
- Ledger-specific adjustment postings, such as `FB50L`.
- Posting periods, which can differ by ledger if configured.
- Reports and reconciliation between ledgers.

The ledger assignments shown are examples.

## Review questions
- Why might profit differ between ledgers?
- What is the leading ledger's code by default?

---
[Back to index](README.md)
