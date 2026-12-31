# Extension Ledgers

## Overview
An extension ledger is assigned to an underlying base ledger and stores only additional entries. Reporting on it shows base plus extension data.

## Diagram
```mermaid
flowchart LR
 B["Base ledger 0L: profit 500"] --> R["Extension report: 530"]
 E["Extension entries: +30"] --> R
```

## Uses
- Management or adjustment postings.
- Simulation or predictive entries, depending on the extension ledger type.

It saves data volume because base entries are not copied.

## Review questions
- Are base entries duplicated?
- What does a report on an extension ledger show?

---
[Back to index](README.md)
