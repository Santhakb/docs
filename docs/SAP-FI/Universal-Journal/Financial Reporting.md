# Financial Reporting

## Overview
Reports read journal lines, usually through CDS views, so users can drill from a total to a document.

## Diagram
```mermaid
flowchart LR
 A["ACDOCA"] --> C["CDS views"] --> Q["Analytical queries"] --> F["Fiori apps"] --> D["Drill down to document"]
```

## Tools
| Need | Tool |
|---|---|
| Line items | Fiori line item apps, FBL3H |
| Trial balance | Trial Balance app |
| Statements | Balance Sheet/Income Statement app, F.01 |

Choose ledger, company code, period and currency consistently.

## Review questions
- Why use CDS views?
- What filters must match when comparing reports?

---
[Back to index](README.md)
