# Analytical Queries

## Overview
A query defines what users see: dimensions to group by, measures to total and filters to restrict.

## Diagram
```mermaid
flowchart LR
 C["Cube view"] --> Q["Query"]
 Q --> D["Dimensions"]
 Q --> M["Measures"]
 Q --> F["Filters"]
```

## Example
| Element | Example |
|---|---|
| Dimension | Company code, G/L account |
| Measure | Amount in company code currency |
| Filter | Ledger 0L, fiscal year |

Query syntax depends on the release.

## Review questions
- What is the difference between dimension and measure?
- Why filter by ledger?

---
[Back to index](README.md)
