# Closing Cockpit Architecture

## Overview
The cockpit organizes closing work from a reusable template into a period task list.

## Diagram
```mermaid
flowchart TD
 T["Template"] --> L["Task list for a period"]
 L --> A["Automated jobs"]
 L --> M["Manual tasks"]
 A --> S["Status and logs"]
 M --> S
```

## Components
| Component | Role |
|---|---|
| Template | Master structure |
| Folder | Groups tasks |
| Task list | Instance for a key date |
| Task | One activity |
| Log | Result and evidence |

Transaction codes and apps depend on the cockpit version installed.

## Review questions
- How does a template differ from a task list?
- What groups tasks?

---
[Back to index](README.md)
