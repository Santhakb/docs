# Fiscal Year Variant

## Overview
The fiscal year variant defines the financial year and its posting periods. It is assigned to a company code.

## Diagram
```mermaid
flowchart TD
 V["Fiscal Year Variant"] --> N["12 normal periods"]
 V --> S["Up to 4 special periods"]
 N --> A["K4: January to December"]
 N --> B["V3: April to March"]
```

## Configuration
| Task | T-code |
|---|---|
| Maintain variant and assign to company code | OB29, OB37 |

## Example
With V3, April is period 1 and March is period 12. 31 March 2027 falls in period 12 of the April 2026 to March 2027 year. The fiscal year number assigned depends on the variant's year shift.

## Review questions
- What is the difference between calendar and non-calendar fiscal years?
- How many special periods are allowed?

---
[Back to index](README.md)
