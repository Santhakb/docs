# CDS Views

## Overview
Core Data Services views model data in layers that SAP calls the Virtual Data Model.

## Diagram
```mermaid
flowchart TD
 T["Database tables"] --> B["Basic views"] --> C["Composite views"] --> Q["Consumption views"]
```

## Layers
| Layer | Role |
|---|---|
| Basic | Close to tables, reusable fields |
| Composite | Joins and business logic |
| Consumption | Built for an app or query |

## Example
```abap
define view entity ZI_GLLine as select from I_JournalEntryItem {
  key CompanyCode,
  key FiscalYear,
  key AccountingDocument,
  key LedgerGLLineItem,
  key Ledger,
  GLAccount
}
```
Illustrative only. It is not tested; add access control and required annotations for real use.

## Review questions
- Name the three layers.
- Why use layers?

---
[Back to index](README.md)
