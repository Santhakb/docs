# Error Handling

## Overview
Failed tasks must be fixed and rerun without duplicating postings.

## Diagram
```mermaid
flowchart TD
 F["Task failed"] --> L["Read log"] --> C["Find cause"] --> X["Fix"] --> P{"Partial postings?"}
 P -->|Yes| V["Check before restart"]
 P -->|No| R["Rerun"]
 V --> R
```

## Common causes
Closed posting period, locked object, missing exchange rate, wrong variant, missing authorization.

## Review questions
- Why check for partial postings?
- Name two causes.

---
[Back to index](README.md)
