# Asset Master Data

## Overview
The asset master describes one asset and holds its assignments and valuation parameters.

## Diagram
```mermaid
flowchart TD
 M["Asset master"] --> G["General<br/>description, quantity"]
 M --> T["Time-dependent<br/>cost center, plant"]
 M --> V["Depreciation areas<br/>key, life, start date"]
```

## Transactions
`AS01` create, `AS02` change, `AS03` display, `AS11` create sub-number.

## Review questions
- What is a sub-number used for?
- Which data is time dependent?

---
[Back to index](README.md)
