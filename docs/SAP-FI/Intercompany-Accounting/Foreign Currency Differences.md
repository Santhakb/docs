# Foreign Currency Differences

## Overview
Partners may keep the same balance in different currencies or use different rates, causing mismatches.

## Diagram
```mermaid
flowchart TD
 T["USD 1,000 balance"] --> A["A converts at 85: 85,000"]
 T --> B["B converts at 84: 84,000"]
 A --> D["Difference 1,000"]
 B --> D
```

## Points
- Compare in transaction currency first.
- Agree a rate source and date.
- Run period-end valuation consistently.
- Exchange differences are not automatically removed on consolidation; follow the applicable standard.

## Review questions
- Which currency do you compare first?
- How can the group reduce differences?

---
[Back to index](README.md)
