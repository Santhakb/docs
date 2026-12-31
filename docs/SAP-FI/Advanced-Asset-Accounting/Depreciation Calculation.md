# Depreciation Calculation

## Overview
The system calculates planned depreciation from value, key, life and start date.

## Diagram
```mermaid
flowchart LR
 V["Base value"] --> K["Key and useful life"] --> S["Start date and period control"] --> P["Planned depreciation"]
```

## Example
Cost 120,000, 5 years, straight line, starting in period 4 of a 12-period year.

Annual 24,000, monthly 2,000, first year 9 months = 18,000.

`AW01N` shows planned values.

## Review questions
- How is a part year calculated?
- Which tool shows planned values?

---
[Back to index](README.md)
