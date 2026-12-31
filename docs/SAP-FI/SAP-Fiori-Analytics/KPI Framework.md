# KPI Framework

## Overview
A KPI has a definition, target and thresholds so that users can judge performance.

## Diagram
```mermaid
flowchart LR
 D["Data source"] --> K["KPI definition"] --> T["Target and thresholds"] --> C["Colored tile"]
```

## Example: days sales outstanding (simplified)
DSO = receivables / credit sales x days.

900,000 / 2,700,000 x 90 = 30 days.

| Status | Threshold |
|---|---|
| Good | Up to 30 |
| Warning | Above 30, up to 45 |
| Critical | Above 45 |

Thresholds are examples.

## Review questions
- What is the DSO in the example?
- Why define thresholds?

---
[Back to index](README.md)
