# Margin Analysis

## Overview
Margin Analysis is account-based profitability analysis in S/4HANA. Characteristics such as customer and product sit on journal lines.

## Diagram
```mermaid
flowchart LR
 R["Revenue 10,000"] --> M["Gross margin 4,000"]
 C["COGS 6,000"] --> M
 M --> D["Analyze by customer, product, region"]
```

## Points
- Reconciles naturally with the G/L because it uses G/L accounts.
- Revenue and COGS can carry profitability segment characteristics.
- Costing-based CO-PA is a separate approach with its own tables.

## Review questions
- What is account-based profitability analysis?
- Which characteristics might you analyze?

---
[Back to index](README.md)
