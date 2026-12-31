# Currency Mapping

## Overview
Currency settings must be consistent so that replicated amounts are correct.

## Diagram
```mermaid
flowchart TD
 S["Source amounts"] --> M["Currency type mapping"] --> T["Target currencies"]
 M --> C["Missing amounts converted by rate settings"]
```

## Check
- Currency codes and decimal places.
- Company code and group currency.
- Exchange rate types and rates.
- Whether amounts are transferred or recalculated.

## Review questions
- Why might group currency totals differ?
- What should be aligned?

---
[Back to index](README.md)
