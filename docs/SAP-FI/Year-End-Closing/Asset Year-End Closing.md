# Asset Year-End Closing

## Overview
Asset closing ensures all acquisitions, transfers, retirements and depreciation are posted, then closes the asset year.

## Diagram
```mermaid
flowchart LR
 A["Settle AuC"] --> B["Physical verification"] --> C["Depreciation run AFAB or AFABN"] --> D["Reconcile with G/L"] --> E["Close asset fiscal year"]
```

## Transactions
| Task | T-code |
|---|---|
| Depreciation run | AFAB, AFABN in newer releases |
| Year-end close | AJAB, or FAA_CMP in newer releases |
| Asset history | S_ALR_87011990 |

In S/4HANA the old fiscal year change program AJRW is no longer needed. Check which closing transaction your release uses.

## Review questions
- Why settle assets under construction?
- What blocks the asset year close? (Incomplete assets or depreciation not fully posted.)

---
[Back to index](README.md)
