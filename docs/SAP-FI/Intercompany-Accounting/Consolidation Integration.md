# Consolidation Integration

## Overview
Intercompany data flows from the Universal Journal into group reporting.

## Diagram
```mermaid
flowchart LR
 J["Entity postings with trading partner"] --> C["Data collection"] --> T["Currency translation"] --> E["Eliminations"] --> S["Consolidated statements"]
```

## Points
- S/4HANA Group Reporting stores consolidation entries in ACDOCU.
- Accounts must map to financial statement items.
- Missing partner values weaken eliminations.

## Review questions
- Where are consolidation entries stored?
- What data drives elimination?

---
[Back to index](README.md)
