# SAP Fiori Fundamentals

## Overview
SAP Fiori is SAP's user experience, with role-based apps opened from the Fiori Launchpad.

## Diagram
```mermaid
flowchart TD
 U["User"] --> R["Business role"]
 R --> C["Catalogs: which apps are allowed"]
 R --> S["Spaces"] --> P["Pages"] --> T["Tiles and apps"]
```

## Terms
| Term | Meaning |
|---|---|
| Launchpad | Entry point |
| Catalog | Set of available apps |
| Space | Top-level navigation area |
| Page | Layout of sections and tiles |
| Role | Assigns content and authorization to users |

Roles are maintained in `PFCG`.

## Review questions
- What does a catalog control?
- How do spaces and pages differ?

---
[Back to index](README.md)
