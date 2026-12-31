# Central Finance Architecture

## Overview
The architecture has source systems, a replication layer and the central target system.

## Diagram
```mermaid
flowchart LR
 S["Source system"] --> SLT["SLT replication server"] --> AIF["AIF: mapping and errors"] --> ACC["Accounting interface"] --> J["Universal Journal ACDOCA"]
```

## Components
| Component | Role |
|---|---|
| Source | Creates business transactions |
| SLT | Captures and transfers data |
| AIF | Monitors messages and errors |
| Mapping | Translates master data and values |
| Target | Posts documents |

## Review questions
- What does SLT do?
- Where do documents end up?

---
[Back to index](README.md)
