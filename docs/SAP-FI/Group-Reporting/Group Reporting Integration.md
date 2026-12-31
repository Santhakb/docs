# Group Reporting Integration

## Overview
Integration with S/4HANA Finance reduces manual transfer of data.

## Diagram
```mermaid
flowchart LR
 F["Accounting postings"] --> J["ACDOCA"] --> M["FS item assignment"] --> G["Group Reporting"]
```

## Points
- Company codes link to consolidation units.
- Trading partner enables eliminations.
- Version and period settings must be consistent.
- External entities can upload files.

## Review questions
- What enables eliminations?
- How do non-SAP units report?

---
[Back to index](README.md)
