# ACDOCT

## Overview
ACDOCT is associated with Universal Journal **totals**. Standard S/4HANA reporting mainly reads line items from ACDOCA, so do not assume ACDOCT is filled or used in your release. Confirm in `SE11` and your release documentation.

## Diagram
```mermaid
flowchart TD
 A["ACDOCA: actual line items"] --> R["CDS views and reports"]
 P["ACDOCP: plan data"] --> R
 U["ACDOCU: consolidation journal"] --> G["Group Reporting"]
 T["ACDOCT: check release usage"] -.-> R
```

## Do not confuse
| Table | Content |
|---|---|
| ACDOCA | Actual journal line items |
| ACDOCP | Planning line items |
| ACDOCU | Consolidation journal entries |
| ACDOCT | Totals-related, release-specific |

For custom reporting, prefer released CDS views over direct table access.

## Review questions
- Which table holds plan data?
- Why prefer released CDS views?

---
[Back to index](README.md)
