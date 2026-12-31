# Advanced Asset Accounting Fundamentals

## Overview
S/4HANA Asset Accounting manages fixed assets as a subledger integrated with the Universal Journal, with each accounting principle updated directly.

## Diagram
```mermaid
flowchart LR
 A["Acquire"] --> C["Capitalize"] --> D["Depreciate"] --> T["Transfer"] --> R["Retire"]
```

## Building blocks
| Block | Purpose |
|---|---|
| Chart of depreciation | Framework of valuation rules |
| Depreciation area | One valuation view |
| Asset class | Grouping and defaults |
| Asset master | Individual asset |

Line items are recorded in ACDOCA.

## Review questions
- Name the four building blocks.
- Where are asset line items stored?

---
[Back to index](README.md)
