# Automated Tasks

## Overview
Automated tasks run programs or transactions, often as background jobs with variants.

## Diagram
```mermaid
flowchart LR
 T["Task with program and variant"] --> J["Background job"] --> L["Job log and spool"] --> S["Status update"]
```

## Points
- Maintain variants with correct period and company code.
- Monitor jobs in `SM37`.
- A technically finished job may still contain business errors, so read the output.

## Review questions
- What is a variant?
- Is a finished job always successful?

---
[Back to index](README.md)
