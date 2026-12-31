# Task Monitoring

## Overview
Monitoring shows which tasks are on time, late or failed.

## Diagram
```mermaid
flowchart TD
 D["Dashboard"] --> O["Overdue"]
 D --> F["Failed"]
 D --> R["Ready to start"]
 O --> X["Escalate"]
 F --> X
```

## Watch
Critical path tasks, errors, overdue items and tasks waiting on others. Review status at agreed times during the close.

## Review questions
- Which tasks need most attention?
- When do you escalate?

---
[Back to index](README.md)
