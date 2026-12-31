# Ledger Architecture Fundamentals

## Overview
Ledger architecture lets one business transaction be reported under different accounting principles, using parallel ledgers in the Universal Journal.

## Diagram
```mermaid
flowchart TD
 T["Business transaction"] --> L["Leading ledger 0L"]
 T --> N["Non-leading ledger"]
 L --> E["Extension ledger<br/>adjustments on top"]
```

## Two approaches to parallel accounting
| Approach | How it works |
|---|---|
| Ledger approach | Separate ledgers, shared accounts where values agree |
| Account approach | Separate G/L accounts within a ledger |

Configuration is maintained in the ledger and currency settings activity (`FINSC_LEDGER`).

## Review questions
- Why use more than one ledger?
- How does the account approach differ?

---
[Back to index](README.md)
