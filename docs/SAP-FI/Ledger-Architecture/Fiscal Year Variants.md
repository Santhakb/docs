# Fiscal Year Variants by Ledger

## Overview
A non-leading ledger can use a different fiscal year from the leading ledger.

## Diagram
```mermaid
gantt
 title Two fiscal years
 dateFormat YYYY-MM-DD
 section Leading ledger
 April to March :a, 2027-04-01, 2028-03-31
 section Local ledger
 January to December :b, 2027-01-01, 2027-12-31
```

## Effect
15 May 2027 is period 2 in an April-March year and period 5 in a January-December year.

Asset Accounting places further restrictions on differing fiscal year variants, so check the rules for your release.

## Review questions
- Which period is May in an April-March year?
- What must be checked for assets?

---
[Back to index](README.md)
