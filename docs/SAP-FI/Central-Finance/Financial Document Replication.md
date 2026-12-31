# Financial Document Replication

## Overview
Source accounting documents are recreated in the target, keeping a reference to the original.

## Diagram
```mermaid
flowchart LR
 D["Source FI document"] --> M["Map values"] --> C{"Checks pass?"}
 C -->|Yes| P["Post in target"]
 C -->|No| E["AIF error"]
```

## Points
- The target number can differ from the source number.
- Configuration in the target, such as periods and document types, is applied.
- Controlling postings can also be replicated.
- Keep source reference fields for traceability.

## Review questions
- Can target document numbers differ?
- What happens if a check fails?

---
[Back to index](README.md)
