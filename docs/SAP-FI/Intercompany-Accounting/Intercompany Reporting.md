# Intercompany Reporting

## Overview
Reports analyze balances and transactions by company pair.

## Diagram
```mermaid
flowchart LR
 D["Journal data"] --> P["Group by company and partner"] --> M["Matrix of balances"] --> X["Exceptions and disclosures"]
```

## Useful reports
- Open receivables and payables by partner.
- Unmatched items and ageing.
- Related party transactions, needed for disclosure under IAS 24 or Ind AS 24.

`FBL3N`, `FBL1N`, `FBL5N` or Fiori line item apps can be filtered by partner where the field is available.

## Review questions
- Which standard covers related party disclosure?
- What does a balance matrix show?

---
[Back to index](README.md)
